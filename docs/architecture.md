# GSMFlow Technical Architecture Proposal

## 1. Windows Desktop App Tech Stack Evaluation
We have evaluated three primary approaches for the desktop client:

### Option A: Electron (Frontend) + Node.js/C++ (Native Modules)
*   **Pros:** Rapid UI development with web technologies, cross-platform potential (though not needed here).
*   **Cons:** Heavy resource usage, harder to secure (source code is easily accessible), complex integration with native USB libraries.

### Option B: C# .NET 8+ (WPF or WinUI 3) - **RECOMMENDED**
*   **Pros:** Native Windows performance, excellent UI frameworks, direct access to Win32/USB APIs, strong security via Native AOT and commercial obfuscators (e.g., Dotfuscator).
*   **Cons:** Windows only (matches project requirements).

### Option C: Pure C++ (Qt or Win32)
*   **Pros:** Maximum performance and minimal footprint, hardest to reverse engineer.
*   **Cons:** Slowest development cycle, high complexity for UI.

**Final Recommendation:** **.NET 8+ (WPF)** for the shell and UI, with **C++ DLLs** for the protocol engine. This provides the best balance of speed, security, and low-level control.

---

## 2. Backend API Structure
**Stack: Node.js (TypeScript) or Go | PostgreSQL | Redis**

### Core Modules
*   **Identity Service:** Handles JWT-based authentication and role-based access control (RBAC).
*   **Credit/Subscription Engine:** Manages user balances, transaction history, and subscription tiers.
*   **Device Registry:** Logs device-specific operations (IMEI/Serial-based) for audit and fraud prevention.
*   **Secure Command Gateway:** Validates if a user has sufficient credits before issuing "unlock tokens" to the client.

---

## 3. Secure Communication Protocol
*   **Transport:** Mandatory TLS 1.3 for all client-server communication.
*   **Message Integrity:** Use **HMAC Request Signing** for sensitive operations (e.g., deducting credits). This prevents man-in-the-middle attacks and request tampering.
*   **Challenge-Response:** Implement a challenge-response mechanism during device operations to ensure the desktop app is genuine and hasn't been modified.
*   **Binary Protection:** The desktop app will use **Code Signing** certificates to verify its identity and prevent tampering by antivirus software or OS security.

---

## 4. USB Communication & Protocols
### Libraries
*   **WinUSB / LibUsbDotNet:** For generic USB communication and custom driver interaction.
*   **ADB/Fastboot:** Integration with Android Debug Bridge for bootloader and system-level access.
*   **Apple Mobile Device Support:** Integration with `MobileDevice.dll` for iPhone/iPad communication.

### Specialized Protocols & Chipsets
*   **Qualcomm:** Sahara and Firehose protocols for EDL (Emergency Download) mode.
*   **MediaTek (MTK):** Brom/Preloader protocols for low-level flashing and FRP bypass.
*   **Spreadtrum (Unisoc):** FDL1/FDL2 protocol for Spreadtrum-based devices.
*   **Samsung:** Odin protocol (Loke) for Samsung-specific firmware flashing.

---

## 5. Security & Anti-Reverse Engineering
*   **Obfuscation:** All .NET assemblies will be obfuscated. C++ code will be compiled with aggressive optimizations and symbol stripping.
*   **Anti-Debugging:** Implement checks for common debuggers (x64dbg, OllyDbg) and virtual environments.
*   **Code Signing:** Use an EV Code Signing certificate to establish trust with Windows SmartScreen and antivirus software.
*   **Virtualization Protection:** Use tools like VMProtect or Themida for the core protocol engine to prevent cracking.

---

## 6. Integration & Ecosystem
*   **Web Portal:** A Next.js-based landing page and dashboard where users can manage their accounts, buy credits via Stripe/PayPal, and download the software.
*   **Unified Auth:** A single login for both the web dashboard and the desktop tool.
*   **Auto-Update System:** The desktop client will feature a background update service to ensure all users are on the latest, most secure version.
*   **Credit Sync:** Real-time credit balance synchronization between the server and the desktop client.
