#include "Samsung.h"
#include "Transport.h"
#include <iostream>
#include <cassert>
#include <cstring>

class MockSamsungTransport : public ITransport {
public:
    bool Open(const std::string& port, uint32_t baudRate) override { return true; }
    void Close() override {}
    int Read(uint8_t* buffer, size_t size, uint32_t timeoutMs) override {
        // Just return a success status or dummy PIT data
        if (size >= 4) {
            std::memcpy(buffer, "PIT\0", 4);
            return 4;
        }
        return 0;
    }
    int Write(const uint8_t* buffer, size_t size) override {
        return size;
    }
};

int main() {
    MockSamsungTransport transport;
    Samsung::Loke::LokeEngine engine(transport);
    
    std::cout << "Starting Samsung Loke Mock Test..." << std::endl;
    bool success = engine.StartSession();
    assert(success);
    
    std::vector<uint8_t> pit;
    success = engine.GetPIT(pit);
    assert(success);
    assert(pit.size() == 4);
    
    std::cout << "Samsung Loke Verified!" << std::endl;
    return 0;
}
