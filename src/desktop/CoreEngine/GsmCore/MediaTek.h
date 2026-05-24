#pragma once
#include <cstdint>
#include <vector>
#include <string>
#include "Transport.h"

namespace MediaTek {

namespace Brom {
    const uint8_t BROM_START_BYTE = 0xA0;
    const uint8_t BROM_CMD_READ16 = 0xA2;
    const uint8_t BROM_CMD_WRITE16 = 0xA1;
    const uint8_t BROM_CMD_READ32 = 0xD1;
    const uint8_t BROM_CMD_WRITE32 = 0xD4;
    const uint8_t BROM_CMD_JUMP_DA = 0xD5;
    const uint8_t BROM_CMD_SEND_DA = 0xD7;
    const uint8_t BROM_CMD_GET_CHIP_ID = 0xE1;

    struct ChipID {
        uint16_t hw_code;
        uint16_t hw_sub_code;
        uint16_t hw_ver;
        uint16_t sw_ver;
    };

    class BromEngine {
        ITransport& transport;
    public:
        BromEngine(ITransport& t);
        bool Handshake();
        bool GetChipID(ChipID& id);
    };
}

namespace Preloader {
    // Similar to Brom but often with different commands or sequences
}

}
