#include "Qualcomm.h"
#include "Transport.h"
#include <iostream>
#include <cstring>

namespace Qualcomm {
namespace Sahara {

SaharaEngine::SaharaEngine(ITransport& t) : transport(t) {}

bool SaharaEngine::Handshake() {
    uint8_t buffer[1024];
    // Sahara starts by the device sending a HELLO packet
    int bytesRead = transport.Read(buffer, sizeof(PacketHeader), 5000);
    if (bytesRead < (int)sizeof(PacketHeader)) {
        std::cerr << "Sahara: Failed to read packet header" << std::endl;
        return false;
    }

    PacketHeader* header = (PacketHeader*)buffer;
    if (header->command == SAHARA_HELLO) {
        std::cout << "Sahara: Packet command: " << header->command << ", length: " << header->length << std::endl;
        bytesRead = transport.Read(buffer + sizeof(PacketHeader), header->length - sizeof(PacketHeader), 1000);
        std::cout << "Sahara: Read remaining " << bytesRead << " bytes" << std::endl;
        
        HelloPacket* hello = (HelloPacket*)buffer;
        std::cout << "Sahara: Received HELLO, version: " << hello->version << ", mode: " << hello->mode << std::endl;

        HelloResponsePacket response;
        std::memset(&response, 0, sizeof(response));
        response.command = SAHARA_HELLO_RESPONSE;
        response.length = sizeof(HelloResponsePacket);
        response.version = 2;
        response.compatible = 1;
        response.status = 0;
        response.mode = hello->mode; // Stay in same mode for now

        if (transport.Write((uint8_t*)&response, sizeof(response)) != sizeof(response)) {
            std::cerr << "Sahara: Failed to write HELLO_RESPONSE" << std::endl;
            return false;
        }

        // Wait for COMMAND_READY
        bytesRead = transport.Read(buffer, sizeof(PacketHeader), 2000);
        if (bytesRead >= (int)sizeof(PacketHeader)) {
            header = (PacketHeader*)buffer;
            if (header->command == SAHARA_COMMAND_READY) {
                std::cout << "Sahara: Received COMMAND_READY" << std::endl;
                return true;
            }
        }
    } else {
        std::cerr << "Sahara: Expected HELLO (0x01), got: " << header->command << std::endl;
    }
    return false;
}

} // namespace Sahara

namespace Firehose {

FirehoseEngine::FirehoseEngine(ITransport& t) : transport(t) {}

bool FirehoseEngine::SendCommand(const std::string& xml) {
    std::cout << "Firehose: Sending command: " << xml << std::endl;
    return transport.Write((const uint8_t*)xml.c_str(), xml.length()) == (int)xml.length();
}

std::string FirehoseEngine::ReceiveResponse() {
    uint8_t buffer[4096];
    int bytesRead = transport.Read(buffer, sizeof(buffer) - 1, 5000);
    if (bytesRead > 0) {
        buffer[bytesRead] = '\0';
        return std::string((char*)buffer);
    }
    return "";
}

} // namespace Firehose

} // namespace Qualcomm
