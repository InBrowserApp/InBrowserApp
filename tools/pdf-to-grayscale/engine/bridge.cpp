#include <emscripten/emscripten.h>
#include <fynepdf/grayscale/grayscale.h>

#include <sstream>

extern "C" EMSCRIPTEN_KEEPALIVE const char* convert_grayscale(const char* pages) {
  using namespace fynepdf::grayscale;
  GrayOptions options;
  std::istringstream selection(pages);
  int page;
  while (selection >> page) {
    options.pages.push_back(page);
  }

  static std::string report;
  report = ToJson(ConvertToGray("/input.pdf", "/output.pdf", options));
  return report.c_str();
}
