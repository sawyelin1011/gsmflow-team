#include "Unisoc.h"
#include <iostream>
#include <cassert>

int main() {
    uint8_t testData[] = { 0x01, 0x02, 0x7E, 0x7D, 0x03 };
    auto frame = Unisoc::CreateFrame(Unisoc::BSL_PKT_TYPE_CONNECT, testData, 5);
    
    std::cout << "Frame size: " << frame.size() << std::endl;
    for (uint8_t b : frame) printf("%02X ", b);
    std::cout << std::endl;

    Unisoc::Packet packet;
    bool success = Unisoc::ParseFrame(frame, packet);
    assert(success);
    assert(packet.type == Unisoc::BSL_PKT_TYPE_CONNECT);
    assert(packet.data.size() == 5);
    assert(packet.data[2] == 0x7E);
    assert(packet.data[3] == 0x7D);

    std::cout << "Protocol Integrity Verified!" << std::endl;
    return 0;
}
