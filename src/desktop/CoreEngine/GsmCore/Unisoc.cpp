#include "Unisoc.h"
#include <algorithm>

namespace Unisoc {

    std::vector<uint8_t> CreateFrame(uint16_t type, const uint8_t* data, uint16_t size) {
        std::vector<uint8_t> pkt;
        pkt.push_back((type >> 8) & 0xFF);
        pkt.push_back(type & 0xFF);
        pkt.push_back((size >> 8) & 0xFF);
        pkt.push_back(size & 0xFF);
        if (data && size > 0) {
            pkt.insert(pkt.end(), data, data + size);
        }

        uint16_t checksum = 0;
        for (uint8_t b : pkt) checksum += b;
        
        // Add checksum to pkt before escaping
        // Wait, checksum is NOT escaped in some versions, but usually it is part of the payload
        // Actually, the frame is: 0x7E <Header+Data+Checksum> 0x7E
        
        pkt.push_back((checksum >> 8) & 0xFF);
        pkt.push_back(checksum & 0xFF);

        std::vector<uint8_t> frame;
        frame.push_back(0x7E);
        for (uint8_t b : pkt) {
            if (b == 0x7E) {
                frame.push_back(0x7D);
                frame.push_back(0x5E);
            } else if (b == 0x7D) {
                frame.push_back(0x7D);
                frame.push_back(0x5D);
            } else {
                frame.push_back(b);
            }
        }
        frame.push_back(0x7E);
        return frame;
    }

    bool ParseFrame(const std::vector<uint8_t>& frame, Packet& outPacket) {
        if (frame.size() < 8) return false;
        if (frame.front() != 0x7E || frame.back() != 0x7E) return false;

        std::vector<uint8_t> unescaped;
        for (size_t i = 1; i < frame.size() - 1; ++i) {
            if (frame[i] == 0x7D) {
                if (i + 1 >= frame.size() - 1) return false;
                if (frame[i+1] == 0x5E) unescaped.push_back(0x7E);
                else if (frame[i+1] == 0x5D) unescaped.push_back(0x7D);
                else return false;
                i++;
            } else {
                unescaped.push_back(frame[i]);
            }
        }

        if (unescaped.size() < 6) return false;

        uint16_t type = (unescaped[0] << 8) | unescaped[1];
        uint16_t size = (unescaped[2] << 8) | unescaped[3];
        
        if (unescaped.size() < (size_t)(6 + size)) return false;

        uint16_t receivedChecksum = (unescaped[4 + size] << 8) | unescaped[5 + size];
        uint16_t calculatedChecksum = 0;
        for (size_t i = 0; i < (size_t)(4 + size); ++i) {
            calculatedChecksum += unescaped[i];
        }

        if (receivedChecksum != calculatedChecksum) return false;

        outPacket.type = type;
        outPacket.data.assign(unescaped.begin() + 4, unescaped.begin() + 4 + size);
        return true;
    }
}
