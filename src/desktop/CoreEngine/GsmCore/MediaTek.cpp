#include "MediaTek.h"
#include "Transport.h"
#include <iostream>

namespace MediaTek {
namespace Brom {

BromEngine::BromEngine(ITransport& t) : transport(t) {}

bool BromEngine::Handshake() {
    // MediaTek Brom handshake usually starts by sending 0xA0 repeatedly
    // until the device responds with 0x5F (some chips) or 0x5A
    uint8_t startByte = BROM_START_BYTE;
    std::cout << "MediaTek: Starting handshake..." << std::endl;

    for (int i = 0; i < 50; ++i) {
        if (transport.Write(&startByte, 1) != 1) {
            continue;
        }

        uint8_t response = 0;
        if (transport.Read(&response, 1, 50) == 1) {
            if (response == 0x5F || response == 0x5A) {
                std::cout << "MediaTek: Handshake successful, received: 0x" << std::hex << (int)response << std::dec << std::endl;
                return true;
            }
        }
    }
    std::cerr << "MediaTek: Handshake failed" << std::endl;
    return false;
}

bool BromEngine::GetChipID(ChipID& id) {
    uint8_t cmd = BROM_CMD_GET_CHIP_ID;
    if (transport.Write(&cmd, 1) != 1) return false;

    uint8_t response = 0;
    if (transport.Read(&response, 1, 100) != 1 || response != 0x0) { // 0x0 is often the ACK for CMDs
        // Some chips don't ACK the GET_CHIP_ID cmd directly but send data
    }

    uint16_t buffer[4];
    if (transport.Read((uint8_t*)buffer, 8, 500) != 8) return false;

    id.hw_code = buffer[0];
    id.hw_sub_code = buffer[1];
    id.hw_ver = buffer[2];
    id.sw_ver = buffer[3];

    return true;
}

} // namespace Brom
} // namespace MediaTek
