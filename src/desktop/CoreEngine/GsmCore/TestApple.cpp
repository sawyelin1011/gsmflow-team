#include "GsmCore.h"
#include "Apple.h"
#include <iostream>
#include <vector>

int main() {
    std::cout << "Testing Apple Device Logic..." << std::endl;

    InitializeEngine();

    char buffer[1024];
    int res = AppleListDevices(buffer, sizeof(buffer));
    if (res == 0) {
        std::cout << "Connected Apple Devices:" << std::endl;
        std::cout << buffer << std::endl;
    } else {
        std::cout << "No Apple devices found or error." << std::endl;
    }

    // Test checkm8 handshake with a dummy ECID
    std::cout << "Testing checkm8 handshake (expect failure if no device)..." << std::endl;
    res = AppleCheckm8Handshake(0x1234567812345678ULL);
    if (res != 0) {
        std::cout << "Handshake failed as expected (no device)." << std::endl;
    }

    std::cout << "Test completed." << std::endl;
    return 0;
}
