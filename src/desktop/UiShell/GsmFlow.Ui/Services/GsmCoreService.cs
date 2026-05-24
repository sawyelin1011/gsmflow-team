using System.Runtime.InteropServices;
using System.Text;

namespace GsmFlow.Ui.Services
{
    public class GsmCoreService
    {
        private const string DllName = "GsmCore";

        [DllImport(DllName, CallingConvention = CallingConvention.Cdecl)]
        private static extern int InitializeEngine();

        [DllImport(DllName, CallingConvention = CallingConvention.Cdecl)]
        private static extern int ListDevices(StringBuilder buffer, int bufferSize);

        [DllImport(DllName, CallingConvention = CallingConvention.Cdecl)]
        private static extern int PerformOperation([MarshalAs(UnmanagedType.LPStr)] string operation, [MarshalAs(UnmanagedType.LPStr)] string deviceId);

        [DllImport(DllName, CallingConvention = CallingConvention.Cdecl)]
        private static extern int UnisocConnect([MarshalAs(UnmanagedType.LPStr)] string portName);

        [DllImport(DllName, CallingConvention = CallingConvention.Cdecl)]
        private static extern int UnisocLoadFDL([MarshalAs(UnmanagedType.LPStr)] string portName, byte[] fdl1, uint fdl1Size, byte[] fdl2, uint fdl2Size);

        [DllImport(DllName, CallingConvention = CallingConvention.Cdecl)]
        private static extern int QualcommSaharaHandshake([MarshalAs(UnmanagedType.LPStr)] string portName);

        [DllImport(DllName, CallingConvention = CallingConvention.Cdecl)]
        private static extern int QualcommFirehoseCommand([MarshalAs(UnmanagedType.LPStr)] string portName, [MarshalAs(UnmanagedType.LPStr)] string xml, StringBuilder responseBuffer, int responseSize);

        [DllImport(DllName, CallingConvention = CallingConvention.Cdecl)]
        private static extern int MediaTekBromHandshake([MarshalAs(UnmanagedType.LPStr)] string portName);

        [DllImport(DllName, CallingConvention = CallingConvention.Cdecl)]
        private static extern int MediaTekGetChipID([MarshalAs(UnmanagedType.LPStr)] string portName, out ushort hwCode);

        [DllImport(DllName, CallingConvention = CallingConvention.Cdecl)]
        private static extern int AppleListDevices(StringBuilder buffer, int bufferSize);

        [DllImport(DllName, CallingConvention = CallingConvention.Cdecl)]
        private static extern int AppleCheckm8Handshake(ulong ecid);

        [DllImport(DllName, CallingConvention = CallingConvention.Cdecl)]
        private static extern int SamsungLokeConnect([MarshalAs(UnmanagedType.LPStr)] string portName);

        [DllImport(DllName, CallingConvention = CallingConvention.Cdecl)]
        private static extern int SamsungLokeFlash([MarshalAs(UnmanagedType.LPStr)] string portName, [MarshalAs(UnmanagedType.LPStr)] string partitionName, byte[] data, uint size);

        public bool Init()
        {
            try
            {
                return InitializeEngine() == 0;
            }
            catch
            {
                return false;
            }
        }

        public string GetDeviceList()
        {
            var buffer = new StringBuilder(4096);
            if (ListDevices(buffer, buffer.Capacity) == 0)
            {
                return buffer.ToString();
            }
            return string.Empty;
        }

        public int Execute(string op, string id)
        {
            return PerformOperation(op, id);
        }

        public bool UnisocHandshake(string port)
        {
            return UnisocConnect(port) == 0;
        }

        public bool UnisocFlashLoaders(string port, byte[] fdl1, byte[] fdl2)
        {
            return UnisocLoadFDL(port, fdl1, (uint)fdl1.Length, fdl2, (uint)fdl2.Length) == 0;
        }

        public bool QualcommHandshake(string port)
        {
            return QualcommSaharaHandshake(port) == 0;
        }

        public string SendFirehose(string port, string xml)
        {
            var buffer = new StringBuilder(4096);
            if (QualcommFirehoseCommand(port, xml, buffer, buffer.Capacity) == 0)
            {
                return buffer.ToString();
            }
            return string.Empty;
        }

        public bool MediaTekHandshake(string port)
        {
            return MediaTekBromHandshake(port) == 0;
        }

        public ushort MediaTekGetId(string port)
        {
            ushort code;
            if (MediaTekGetChipID(port, out code) == 0)
                return code;
            return 0;
        }

        public string GetAppleDeviceList()
        {
            var buffer = new StringBuilder(4096);
            if (AppleListDevices(buffer, buffer.Capacity) == 0)
            {
                return buffer.ToString();
            }
            return string.Empty;
        }

        public bool AppleHandshake(ulong ecid)
        {
            return AppleCheckm8Handshake(ecid) == 0;
        }

        public bool SamsungHandshake(string port)
        {
            return SamsungLokeConnect(port) == 0;
        }

        public bool SamsungFlash(string port, string partition, byte[] data)
        {
            return SamsungLokeFlash(port, partition, data, (uint)data.Length) == 0;
        }
    }
}
