#pragma once
#include <cstdint>
#include <vector>
#include <string>
#include "Transport.h"

namespace Qualcomm {

namespace Sahara {
    enum Command {
        SAHARA_HELLO = 0x01,
        SAHARA_HELLO_RESPONSE = 0x02,
        SAHARA_READ_DATA = 0x03,
        SAHARA_END_IMAGE_TRANSFER = 0x04,
        SAHARA_DONE = 0x05,
        SAHARA_DONE_RESPONSE = 0x06,
        SAHARA_RESET = 0x07,
        SAHARA_RESET_RESPONSE = 0x08,
        SAHARA_MEMORY_DEBUG = 0x09,
        SAHARA_MEMORY_READ = 0x0A,
        SAHARA_COMMAND_READY = 0x0B,
        SAHARA_COMMAND_SWITCH_MODE = 0x0C,
        SAHARA_COMMAND_EXECUTE = 0x0D,
        SAHARA_COMMAND_EXECUTE_RESPONSE = 0x0E,
        SAHARA_COMMAND_EXECUTE_DATA = 0x0F,
        SAHARA_64BIT_MEMORY_DEBUG = 0x10,
        SAHARA_64BIT_MEMORY_READ = 0x11,
        SAHARA_64BIT_READ_DATA = 0x12,
    };

    struct PacketHeader {
        uint32_t command;
        uint32_t length;
    };

    struct HelloPacket {
        uint32_t command; // 0x01
        uint32_t length;  // 0x30
        uint32_t version;
        uint32_t compatible;
        uint32_t max_packet_size;
        uint32_t mode;
        uint32_t reserved[6];
    };

    struct HelloResponsePacket {
        uint32_t command; // 0x02
        uint32_t length;  // 0x30
        uint32_t version;
        uint32_t compatible;
        uint32_t status;
        uint32_t mode;
        uint32_t reserved[6];
    };

    struct ReadDataPacket {
        uint32_t command; // 0x03
        uint32_t length;  // 0x14
        uint32_t image_id;
        uint32_t offset;
        uint32_t data_length;
    };

    class SaharaEngine {
        ITransport& transport;
    public:
        SaharaEngine(ITransport& t);
        bool Handshake();
    };
}

namespace Firehose {
    class FirehoseEngine {
        ITransport& transport;
    public:
        FirehoseEngine(ITransport& t);
        bool SendCommand(const std::string& xml);
        std::string ReceiveResponse();
    };
}

}
