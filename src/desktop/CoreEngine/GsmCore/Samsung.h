#pragma once
#include <cstdint>
#include <vector>
#include <string>
#include "Transport.h"

namespace Samsung {

namespace Loke {
    const char LOKE_SIGNATURE[] = "LOKE";

    enum Command {
        LOKE_CMD_PIT_REQUEST = 0x00,
        LOKE_CMD_FLASH_PARTITION = 0x01,
        LOKE_CMD_SESSION_START = 0x02,
        LOKE_CMD_SESSION_END = 0x03,
        LOKE_CMD_REBOOT = 0x04
    };

    struct PacketHeader {
        char signature[4]; // "LOKE"
        uint32_t command;
        uint32_t length;
    };

    class LokeEngine {
        ITransport& transport;
    public:
        LokeEngine(ITransport& t);
        bool SendCommand(Command cmd, const uint8_t* data, uint32_t size);
        bool ReceiveResponse(uint8_t* buffer, uint32_t size, uint32_t* receivedSize);
        
        bool StartSession();
        bool EndSession();
        bool GetPIT(std::vector<uint8_t>& pitData);
        bool FlashPartition(const std::string& name, const uint8_t* data, uint32_t size);
    };
}

}
