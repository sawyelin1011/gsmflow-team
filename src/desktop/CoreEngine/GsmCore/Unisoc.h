#pragma once
#include <cstdint>
#include <vector>

namespace Unisoc {
    const uint8_t BSL_PKT_TYPE_CHECK_BAUD = 0x03;
    const uint8_t BSL_PKT_TYPE_CONNECT = 0x05;
    const uint8_t BSL_PKT_TYPE_START_DATA = 0x10;
    const uint8_t BSL_PKT_TYPE_MID_DATA = 0x11;
    const uint8_t BSL_PKT_TYPE_END_DATA = 0x12;
    const uint8_t BSL_PKT_TYPE_EXEC_DATA = 0x13;
    const uint8_t BSL_PKT_TYPE_READ_FLASH = 0x14;
    const uint8_t BSL_PKT_TYPE_WRITE_FLASH = 0x15;
    const uint8_t BSL_PKT_TYPE_READ_CHIPID = 0x19;
    
    const uint8_t BSL_REP_ACK = 0x80;
    const uint8_t BSL_REP_VER = 0x81;
    
    struct Packet {
        uint16_t type;
        std::vector<uint8_t> data;
    };

    std::vector<uint8_t> CreateFrame(uint16_t type, const uint8_t* data, uint16_t size);
    bool ParseFrame(const std::vector<uint8_t>& frame, Packet& outPacket);
}
