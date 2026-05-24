#pragma once
#include <cstdint>
#include <string>
#include <vector>
#include <libirecovery.h>

namespace Apple {

enum class DeviceMode {
    Unknown,
    Normal,
    Recovery,
    DFU
};

struct DeviceInfo {
    std::string udid;
    uint64_t ecid;
    std::string productType;
    DeviceMode mode;
};

class IosDevice {
public:
    static std::vector<DeviceInfo> ListDevices();
    static bool IsInDfuMode(uint64_t ecid);
    static int EnterPwnedDfu(uint64_t ecid);
};

namespace Checkm8 {
    // Initial handshake and exploit constants
    const uint16_t APPLE_VENDOR_ID = 0x05AC;
    const uint16_t DFU_PRODUCT_ID = 0x1227;

    int PerformCheckm8(uint64_t ecid);
}

}
