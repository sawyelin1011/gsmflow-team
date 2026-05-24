#pragma once
#include <cstdint>

#if defined(_WIN32)
    #ifdef GSMCORE_EXPORTS
        #define GSMCORE_API __declspec(dllexport)
    #else
        #define GSMCORE_API __declspec(dllimport)
    #endif
#else
    #define GSMCORE_API __attribute__((visibility("default")))
#endif

extern "C" {
    GSMCORE_API int InitializeEngine();
    GSMCORE_API int ListDevices(char* buffer, int bufferSize);
    GSMCORE_API int PerformOperation(const char* operation, const char* deviceId);
    
    // Unisoc specific
    GSMCORE_API int UnisocConnect(const char* portName);
    GSMCORE_API int UnisocLoadFDL(const char* portName, const uint8_t* fdl1, uint32_t fdl1Size, const uint8_t* fdl2, uint32_t fdl2Size);

    // Qualcomm specific
    GSMCORE_API int QualcommSaharaHandshake(const char* portName);
    GSMCORE_API int QualcommFirehoseCommand(const char* portName, const char* xml, char* responseBuffer, int responseSize);

    // MediaTek specific
    GSMCORE_API int MediaTekBromHandshake(const char* portName);
    GSMCORE_API int MediaTekGetChipID(const char* portName, uint16_t* hwCode);

    // Apple specific
    GSMCORE_API int AppleListDevices(char* buffer, int bufferSize);
    GSMCORE_API int AppleCheckm8Handshake(uint64_t ecid);

    // Samsung specific
    GSMCORE_API int SamsungLokeConnect(const char* portName);
    GSMCORE_API int SamsungLokeFlash(const char* portName, const char* partitionName, const uint8_t* data, uint32_t size);
}
