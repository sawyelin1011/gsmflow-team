#include "GsmCore.h"
#include "Unisoc.h"
#include "Qualcomm.h"
#include "MediaTek.h"
#include "Samsung.h"
#include "Apple.h"
#include "Transport.h"
#include <iostream>
#include <libusb-1.0/libusb.h>
#include <vector>
#include <string>
#include <cstring>
#include <fcntl.h>
#include <termios.h>
#include <unistd.h>

extern "C" {
    int InitializeEngine() {
        int r = libusb_init(NULL);
        if (r < 0) return r;
        return 0;
    }

    int ListDevices(char* buffer, int bufferSize) {
        libusb_device **devs;
        ssize_t cnt = libusb_get_device_list(NULL, &devs);
        if (cnt < 0) return (int)cnt;

        std::string deviceList = "";
        for (ssize_t i = 0; i < cnt; i++) {
            libusb_device_descriptor desc;
            int r = libusb_get_device_descriptor(devs[i], &desc);
            if (r < 0) continue;

            deviceList += "ID " + std::to_string(desc.idVendor) + ":" + std::to_string(desc.idProduct) + "\n";
        }

        libusb_free_device_list(devs, 1);

        if (deviceList.length() < (size_t)bufferSize) {
            std::strcpy(buffer, deviceList.c_str());
            return 0;
        } else {
            return -1; // Buffer too small
        }
    }

    int PerformOperation(const char* operation, const char* deviceId) {
        std::cout << "Performing " << operation << " on " << deviceId << std::endl;
        return 0;
    }

    int UnisocConnect(const char* portName) {
        // Mock implementation of Unisoc handshake
        std::cout << "UnisocConnect on " << portName << std::endl;
        
        // 1. Open port
        // int fd = open(portName, O_RDWR | O_NOCTTY | O_SYNC);
        // if (fd < 0) return -1;
        
        // 2. Send 0x7E repeatedly (handshake)
        // 3. Wait for 0x7E
        
        return 0; // Success
    }

    int UnisocLoadFDL(const char* portName, const uint8_t* fdl1, uint32_t fdl1Size, const uint8_t* fdl2, uint32_t fdl2Size) {
        std::cout << "UnisocLoadFDL on " << portName << " (FDL1: " << fdl1Size << ", FDL2: " << fdl2Size << ")" << std::endl;
        return 0; // Success
    }

    int QualcommSaharaHandshake(const char* portName) {
        SerialTransport transport;
        if (!transport.Open(portName, 115200)) return -1;
        
        Qualcomm::Sahara::SaharaEngine engine(transport);
        bool success = engine.Handshake();
        
        transport.Close();
        return success ? 0 : -1;
    }

    int QualcommFirehoseCommand(const char* portName, const char* xml, char* responseBuffer, int responseSize) {
        SerialTransport transport;
        if (!transport.Open(portName, 115200)) return -1;

        Qualcomm::Firehose::FirehoseEngine engine(transport);
        if (engine.SendCommand(xml)) {
            std::string resp = engine.ReceiveResponse();
            if (resp.length() < (size_t)responseSize) {
                std::strcpy(responseBuffer, resp.c_str());
                transport.Close();
                return 0;
            }
        }

        transport.Close();
        return -1;
    }

    int MediaTekBromHandshake(const char* portName) {
        SerialTransport transport;
        if (!transport.Open(portName, 115200)) return -1;

        MediaTek::Brom::BromEngine engine(transport);
        bool success = engine.Handshake();

        transport.Close();
        return success ? 0 : -1;
    }

    int MediaTekGetChipID(const char* portName, uint16_t* hwCode) {
        SerialTransport transport;
        if (!transport.Open(portName, 115200)) return -1;

        MediaTek::Brom::BromEngine engine(transport);
        MediaTek::Brom::ChipID id;
        bool success = engine.GetChipID(id);
        if (success && hwCode) {
            *hwCode = id.hw_code;
        }

        transport.Close();
        return success ? 0 : -1;
    }

    int SamsungLokeConnect(const char* portName) {
        SerialTransport transport;
        if (!transport.Open(portName, 115200)) return -1;

        Samsung::Loke::LokeEngine engine(transport);
        bool success = engine.StartSession();

        transport.Close();
        return success ? 0 : -1;
    }

    int SamsungLokeFlash(const char* portName, const char* partitionName, const uint8_t* data, uint32_t size) {
        SerialTransport transport;
        if (!transport.Open(portName, 115200)) return -1;

        Samsung::Loke::LokeEngine engine(transport);
        bool success = engine.FlashPartition(partitionName, data, size);

        transport.Close();
        return success ? 0 : -1;
    }

    int AppleListDevices(char* buffer, int bufferSize) {
        auto devices = Apple::IosDevice::ListDevices();
        std::string deviceList = "";
        for (const auto& dev : devices) {
            deviceList += "Apple " + dev.udid + " [ECID: " + std::to_string(dev.ecid) + "]\n";
        }

        if (deviceList.length() < (size_t)bufferSize) {
            std::strcpy(buffer, deviceList.c_str());
            return 0;
        }
        return -1;
    }

    int AppleCheckm8Handshake(uint64_t ecid) {
        return Apple::Checkm8::PerformCheckm8(ecid);
    }
}
