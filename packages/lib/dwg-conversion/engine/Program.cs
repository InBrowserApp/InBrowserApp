using System.IO;
using System.Runtime.InteropServices.JavaScript;
using System.Runtime.Versioning;
using System.Text;
using ACadSharp.IO;

[assembly: SupportedOSPlatform("browser")]

public static partial class DwgEngine
{
    public static void Main() { }

    [JSExport]
    public static byte[] Convert(byte[] input)
    {
        Encoding.RegisterProvider(CodePagesEncodingProvider.Instance);
        using var source = new MemoryStream(input, writable: false);
        using var output = new MemoryStream();
        var document = DwgReader.Read(source);
        using var writer = new DxfWriter(output, document);
        writer.Write();
        return output.ToArray();
    }
}
