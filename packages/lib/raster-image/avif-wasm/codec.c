#include <stdint.h>
#include <stdlib.h>

#include "avif/avif.h"

typedef struct {
  avifEncoder *encoder;
  avifImage *image;
  avifRWData output;
} Writer;

Writer *writer_create(uint32_t width, uint32_t height, int repetitions) {
  Writer *writer = calloc(1, sizeof(*writer));
  if (!writer) return NULL;

  writer->encoder = avifEncoderCreate();
  writer->image = avifImageCreate(width, height, 8, AVIF_PIXEL_FORMAT_YUV444);
  if (!writer->encoder || !writer->image) {
    if (writer->encoder) avifEncoderDestroy(writer->encoder);
    if (writer->image) avifImageDestroy(writer->image);
    free(writer);
    return NULL;
  }

  writer->encoder->maxThreads = 1;
  writer->encoder->speed = 8;
  writer->encoder->quality = 80;
  writer->encoder->qualityAlpha = AVIF_QUALITY_LOSSLESS;
  writer->encoder->timescale = 1000;
  writer->encoder->repetitionCount = repetitions;

  writer->image->colorPrimaries = AVIF_COLOR_PRIMARIES_BT709;
  writer->image->transferCharacteristics = AVIF_TRANSFER_CHARACTERISTICS_SRGB;
  writer->image->matrixCoefficients = AVIF_MATRIX_COEFFICIENTS_BT709;
  return writer;
}

int writer_add(Writer *writer, uint8_t *pixels, uint32_t duration) {
  avifRGBImage rgb;
  avifRGBImageSetDefaults(&rgb, writer->image);
  rgb.format = AVIF_RGB_FORMAT_RGBA;
  rgb.pixels = pixels;
  rgb.rowBytes = writer->image->width * 4;

  return avifImageRGBToYUV(writer->image, &rgb) == AVIF_RESULT_OK &&
         avifEncoderAddImage(writer->encoder, writer->image, duration,
                             AVIF_ADD_IMAGE_FLAG_NONE) == AVIF_RESULT_OK;
}

uint8_t *writer_finish(Writer *writer) {
  if (avifEncoderFinish(writer->encoder, &writer->output) != AVIF_RESULT_OK) return NULL;
  return writer->output.data;
}

size_t writer_size(const Writer *writer) {
  return writer->output.size;
}

void writer_destroy(Writer *writer) {
  avifRWDataFree(&writer->output);
  avifImageDestroy(writer->image);
  avifEncoderDestroy(writer->encoder);
  free(writer);
}

typedef struct {
  avifDecoder *decoder;
  /* Metadata handed to JavaScript in wasm's little-endian memory. */
  int32_t info[9];
} Reader;

static uint8_t orientation(const avifImage *image) {
  unsigned rotation = image->transformFlags & AVIF_TRANSFORM_IROT ? image->irot.angle : 0;
  static const uint8_t exif[3][4] = {{1, 8, 3, 6}, {4, 5, 2, 7}, {2, 7, 4, 5}};
  unsigned mirror = image->transformFlags & AVIF_TRANSFORM_IMIR ? image->imir.axis + 1 : 0;
  return exif[mirror][rotation];
}

Reader *reader_create(const uint8_t *input, size_t size) {
  avifDecoder *decoder = avifDecoderCreate();
  if (!decoder) return NULL;
  decoder->maxThreads = 1;
  decoder->ignoreExif = AVIF_TRUE;
  decoder->ignoreXMP = AVIF_TRUE;
  avifCropRect crop;
  if (avifDecoderSetSource(decoder, AVIF_DECODER_SOURCE_TRACKS) != AVIF_RESULT_OK ||
      avifDecoderSetIOMemory(decoder, input, size) != AVIF_RESULT_OK ||
      avifDecoderParse(decoder) != AVIF_RESULT_OK || decoder->imageCount < 2) {
    avifDecoderDestroy(decoder);
    return NULL;
  }
  const avifImage *image = decoder->image;
  crop = (avifCropRect){0, 0, image->width, image->height};
  if (image->transformFlags & AVIF_TRANSFORM_CLAP) {
    if (!avifCropRectFromCleanApertureBox(&crop, &image->clap, image->width,
                                         image->height, &decoder->diag)) {
      avifDecoderDestroy(decoder);
      return NULL;
    }
  }

  Reader *reader = malloc(sizeof(*reader));
  if (!reader) {
    avifDecoderDestroy(decoder);
    return NULL;
  }
  *reader = (Reader){decoder, {
      image->width, image->height, crop.x, crop.y, crop.width, crop.height,
      decoder->imageCount, decoder->repetitionCount, orientation(image),
  }};
  return reader;
}

const int32_t *reader_info(const Reader *reader) {
  return reader->info;
}

double reader_next(Reader *reader, uint8_t *pixels) {
  avifDecoder *decoder = reader->decoder;
  if (avifDecoderNextImage(decoder) != AVIF_RESULT_OK ||
      decoder->image->width != (uint32_t)reader->info[0] ||
      decoder->image->height != (uint32_t)reader->info[1]) return -1;

  avifRGBImage rgb;
  avifRGBImageSetDefaults(&rgb, decoder->image);
  rgb.depth = 8;
  rgb.format = AVIF_RGB_FORMAT_RGBA;
  rgb.pixels = pixels;
  rgb.rowBytes = rgb.width * 4;
  return avifImageYUVToRGB(decoder->image, &rgb) == AVIF_RESULT_OK
             ? decoder->imageTiming.duration * 1000
             : -1;
}

void reader_destroy(Reader *reader) {
  avifDecoderDestroy(reader->decoder);
  free(reader);
}
