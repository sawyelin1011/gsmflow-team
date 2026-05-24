#include "Samsung.h"
#include <cstring>
#include <iostream>

namespace Samsung {
namespace Loke {

LokeEngine::LokeEngine(ITransport& t) : transport(t) {}

bool LokeEngine::SendCommand(Command cmd, const uint8_t* data, uint32_t size) {
    PacketHeader header;
    std::memcpy(header.signature, LOKE_SIGNATURE, 4);
    header.command = (uint32_t)cmd;
    header.length = size;

    if (transport.Write((uint8_t*)&header, sizeof(header)) != sizeof(header)) {
        return false;
    }

    if (data && size > 0) {
        if (transport.Write(data, size) != (int)size) {
            return false;
        }
    }

    return true;
}

bool LokeEngine::ReceiveResponse(uint8_t* buffer, uint32_t size, uint32_t* receivedSize) {
    int read = transport.Read(buffer, size, 5000);
    if (read < 0) return false;
    if (receivedSize) *receivedSize = (uint32_t)read;
    return true;
}

bool LokeEngine::StartSession() {
    std::cout << "Samsung Loke: Starting session..." << std::endl;
    return SendCommand(LOKE_CMD_SESSION_START, nullptr, 0);
}

bool LokeEngine::EndSession() {
    std::cout << "Samsung Loke: Ending session..." << std::endl;
    return SendCommand(LOKE_CMD_SESSION_END, nullptr, 0);
}

bool LokeEngine::GetPIT(std::vector<uint8_t>& pitData) {
    std::cout << "Samsung Loke: Requesting PIT..." << std::endl;
    if (!SendCommand(LOKE_CMD_PIT_REQUEST, nullptr, 0)) return false;

    uint8_t buffer[4096];
    uint32_t received;
    if (ReceiveResponse(buffer, sizeof(buffer), &received)) {
        pitData.assign(buffer, buffer + received);
        return true;
    }
    return false;
}

bool LokeEngine::FlashPartition(const std::string& name, const uint8_t* data, uint32_t size) {
    std::cout << "Samsung Loke: Flashing partition " << name << " (" << size << " bytes)..." << std::endl;
    
    // In a real implementation, we might send the partition name first or as part of the data
    // Here we'll just send the data with the FLASH_PARTITION command
    return SendCommand(LOKE_CMD_FLASH_PARTITION, data, size);
}

}
}
