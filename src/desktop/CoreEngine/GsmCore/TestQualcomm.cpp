#include "Qualcomm.h"
#include "Transport.h"
#include <iostream>
#include <cassert>
#include <cstring>

class MockSaharaTransport : public ITransport {
    std::vector<uint8_t> readBuffer;
public:
    bool Open(const std::string& port, uint32_t baudRate) override { return true; }
    void Close() override {}
    int Read(uint8_t* buffer, size_t size, uint32_t timeoutMs) override {
        if (readBuffer.empty()) {
            static int step = 0;
            if (step == 0) {
                Qualcomm::Sahara::HelloPacket hello;
                std::memset(&hello, 0, sizeof(hello));
                hello.command = Qualcomm::Sahara::SAHARA_HELLO;
                hello.length = sizeof(hello);
                hello.version = 2;
                hello.mode = 0;
                uint8_t* p = (uint8_t*)&hello;
                readBuffer.assign(p, p + sizeof(hello));
                step++;
            } else if (step == 1) {
                Qualcomm::Sahara::PacketHeader ready;
                ready.command = Qualcomm::Sahara::SAHARA_COMMAND_READY;
                ready.length = sizeof(ready);
                uint8_t* p = (uint8_t*)&ready;
                readBuffer.assign(p, p + sizeof(ready));
                step++;
            }
        }

        if (readBuffer.empty()) return 0;
        
        size_t toRead = std::min(size, readBuffer.size());
        std::memcpy(buffer, readBuffer.data(), toRead);
        readBuffer.erase(readBuffer.begin(), readBuffer.begin() + toRead);
        return (int)toRead;
    }
    int Write(const uint8_t* buffer, size_t size) override {
        return size;
    }
};

int main() {
    MockSaharaTransport transport;
    Qualcomm::Sahara::SaharaEngine engine(transport);
    
    std::cout << "Starting Sahara Mock Test..." << std::endl;
    bool success = engine.Handshake();
    assert(success);
    
    std::cout << "Sahara Handshake Verified!" << std::endl;
    return 0;
}
