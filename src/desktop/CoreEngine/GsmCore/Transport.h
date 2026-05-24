#pragma once
#include <cstdint>
#include <vector>
#include <string>

class ITransport {
public:
    virtual ~ITransport() {}
    virtual bool Open(const std::string& port, uint32_t baudRate) = 0;
    virtual void Close() = 0;
    virtual int Read(uint8_t* buffer, size_t size, uint32_t timeoutMs) = 0;
    virtual int Write(const uint8_t* buffer, size_t size) = 0;
};

// Serial implementation for POSIX (Linux/macOS)
#ifndef _WIN32
#include <fcntl.h>
#include <termios.h>
#include <unistd.h>
#include <poll.h>

class SerialTransport : public ITransport {
    int fd = -1;
public:
    bool Open(const std::string& port, uint32_t baudRate) override {
        fd = open(port.c_str(), O_RDWR | O_NOCTTY | O_SYNC);
        if (fd < 0) return false;

        struct termios tty;
        if (tcgetattr(fd, &tty) != 0) return false;

        speed_t speed = B115200; // Default
        switch (baudRate) {
            case 9600: speed = B9600; break;
            case 115200: speed = B115200; break;
            case 921600: speed = B921600; break;
        }

        cfsetospeed(&tty, speed);
        cfsetispeed(&tty, speed);

        tty.c_cflag = (tty.c_cflag & ~CSIZE) | CS8;
        tty.c_iflag &= ~IGNBRK;
        tty.c_lflag = 0;
        tty.c_oflag = 0;
        tty.c_cc[VMIN]  = 0;
        tty.c_cc[VTIME] = 5;

        tty.c_iflag &= ~(IXON | IXOFF | IXANY);
        tty.c_cflag |= (CLOCAL | CREAD);
        tty.c_cflag &= ~(PARENB | PARODD);
        tty.c_cflag &= ~CSTOPB;
        tty.c_cflag &= ~CRTSCTS;

        if (tcsetattr(fd, TCSANOW, &tty) != 0) return false;
        return true;
    }

    void Close() override {
        if (fd >= 0) close(fd);
        fd = -1;
    }

    int Read(uint8_t* buffer, size_t size, uint32_t timeoutMs) override {
        struct pollfd pfd;
        pfd.fd = fd;
        pfd.events = POLLIN;
        int ret = poll(&pfd, 1, timeoutMs);
        if (ret > 0 && (pfd.revents & POLLIN)) {
            return read(fd, buffer, size);
        }
        return 0;
    }

    int Write(const uint8_t* buffer, size_t size) override {
        return write(fd, buffer, size);
    }
};
#else
// Windows implementation using Win32 API
#include <windows.h>
class SerialTransport : public ITransport {
    HANDLE hSerial = INVALID_HANDLE_VALUE;
public:
    bool Open(const std::string& port, uint32_t baudRate) override {
        std::string fullPath = "\\\\.\\" + port;
        hSerial = CreateFileA(fullPath.c_str(), GENERIC_READ | GENERIC_WRITE, 0, NULL, OPEN_EXISTING, 0, NULL);
        if (hSerial == INVALID_HANDLE_VALUE) return false;

        DCB dcbSerialParams = { 0 };
        dcbSerialParams.DCBlength = sizeof(dcbSerialParams);
        if (!GetCommState(hSerial, &dcbSerialParams)) {
            CloseHandle(hSerial);
            return false;
        }

        dcbSerialParams.BaudRate = baudRate;
        dcbSerialParams.ByteSize = 8;
        dcbSerialParams.StopBits = ONESTOPBIT;
        dcbSerialParams.Parity = NOPARITY;
        dcbSerialParams.fOutxCtsFlow = FALSE;
        dcbSerialParams.fOutxDsrFlow = FALSE;
        dcbSerialParams.fDtrControl = DTR_CONTROL_ENABLE;
        dcbSerialParams.fRtsControl = RTS_CONTROL_ENABLE;

        if (!SetCommState(hSerial, &dcbSerialParams)) {
            CloseHandle(hSerial);
            return false;
        }

        COMMTIMEOUTS timeouts = { 0 };
        timeouts.ReadIntervalTimeout = 50;
        timeouts.ReadTotalTimeoutConstant = 50;
        timeouts.ReadTotalTimeoutMultiplier = 10;
        timeouts.WriteTotalTimeoutConstant = 50;
        timeouts.WriteTotalTimeoutMultiplier = 10;

        if (!SetCommTimeouts(hSerial, &timeouts)) {
            CloseHandle(hSerial);
            return false;
        }

        return true;
    }

    void Close() override {
        if (hSerial != INVALID_HANDLE_VALUE) CloseHandle(hSerial);
        hSerial = INVALID_HANDLE_VALUE;
    }

    int Read(uint8_t* buffer, size_t size, uint32_t timeoutMs) override {
        DWORD bytesRead = 0;
        if (ReadFile(hSerial, buffer, (DWORD)size, &bytesRead, NULL)) {
            return (int)bytesRead;
        }
        return -1;
    }

    int Write(const uint8_t* buffer, size_t size) override {
        DWORD bytesWritten = 0;
        if (WriteFile(hSerial, buffer, (DWORD)size, &bytesWritten, NULL)) {
            return (int)bytesWritten;
        }
        return -1;
    }
};
#endif
