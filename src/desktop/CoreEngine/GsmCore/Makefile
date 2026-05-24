CXX = g++
CXXFLAGS = -Wall -fPIC -I.
LDFLAGS = -shared -lusb-1.0 -limobiledevice-1.0 -lirecovery-1.0

SRCS = GsmCore.cpp Unisoc.cpp Qualcomm.cpp MediaTek.cpp Samsung.cpp Apple.cpp
HEADERS = GsmCore.h Unisoc.h Qualcomm.h MediaTek.h Samsung.h Apple.h Transport.h

all: libGsmCore.so test_unisoc test_qualcomm test_samsung test_apple

test_samsung: TestSamsung.cpp Samsung.cpp
	$(CXX) $(CXXFLAGS) -o $@ $^

libGsmCore.so: $(SRCS) $(HEADERS)
	$(CXX) $(CXXFLAGS) $(LDFLAGS) -o $@ $(SRCS)

test_unisoc: TestUnisoc.cpp Unisoc.cpp
	$(CXX) $(CXXFLAGS) -o $@ $^

test_qualcomm: TestQualcomm.cpp Qualcomm.cpp
	$(CXX) $(CXXFLAGS) -o $@ $^

test_apple: TestApple.cpp Apple.cpp GsmCore.cpp Unisoc.cpp Qualcomm.cpp MediaTek.cpp Samsung.cpp
	$(CXX) $(CXXFLAGS) -o $@ $^ -lusb-1.0 -limobiledevice-1.0 -lirecovery-1.0

clean:
	rm -f *.so test_unisoc test_qualcomm test_samsung test_apple
