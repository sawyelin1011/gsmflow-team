using System;
using System.Net.Http;
using System.Net.Http.Headers;
using System.Security.Cryptography;
using System.Text;
using System.Text.Json;
using System.Threading.Tasks;

namespace GsmFlow.Client
{
    public class GsmFlowClient
    {
        private readonly HttpClient _httpClient;
        private readonly string _baseUrl;
        private readonly string _hmacSecret;
        private string _jwtToken;

        public GsmFlowClient(string baseUrl, string hmacSecret)
        {
            _baseUrl = baseUrl.TrimEnd('/');
            _hmacSecret = hmacSecret;
            _httpClient = new HttpClient();
        }

        public async Task<bool> LoginAsync(string email, string password)
        {
            var body = new { email, password };
            var content = new StringContent(JsonSerializer.Serialize(body), Encoding.UTF8, "application/json");
            
            var response = await _httpClient.PostAsync($"{_baseUrl}/api/auth/login", content);
            if (!response.IsSuccessStatusCode) return false;

            var result = await response.Content.ReadAsStringAsync();
            using var doc = JsonDocument.Parse(result);
            _jwtToken = doc.RootElement.GetProperty("token").GetString();
            
            _httpClient.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", _jwtToken);
            return true;
        }

        public async Task<decimal?> GetBalanceAsync()
        {
            var response = await _httpClient.GetAsync($"{_baseUrl}/api/credits/balance");
            if (!response.IsSuccessStatusCode) return null;

            var result = await response.Content.ReadAsStringAsync();
            using var doc = JsonDocument.Parse(result);
            return doc.RootElement.GetProperty("balance").GetDecimal();
        }

        public async Task<string> RequestUnlockTokenAsync(string imei, string serialNumber, string operation)
        {
            var body = new { imei, serialNumber, operation };
            return await SendSecureRequestAsync("POST", "/api/gateway/unlock", body);
        }

        public async Task<string> VerifyUnlockTokenAsync(string token)
        {
            var body = new { token };
            var content = new StringContent(JsonSerializer.Serialize(body), Encoding.UTF8, "application/json");
            var response = await _httpClient.PostAsync($"{_baseUrl}/api/gateway/verify", content);
            return await response.Content.ReadAsStringAsync();
        }

        private async Task<string> SendSecureRequestAsync(string method, string path, object body)
        {
            var jsonBody = JsonSerializer.Serialize(body);
            var timestamp = DateTimeOffset.UtcNow.ToUnixTimeSeconds().ToString();
            var hmac = CalculateHMAC(timestamp, jsonBody);

            var request = new HttpRequestMessage(new HttpMethod(method), $"{_baseUrl}{path}");
            request.Content = new StringContent(jsonBody, Encoding.UTF8, "application/json");
            request.Headers.Add("x-gsmflow-hmac", hmac);
            request.Headers.Add("x-gsmflow-timestamp", timestamp);

            var response = await _httpClient.SendAsync(request);
            return await response.Content.ReadAsStringAsync();
        }

        private string CalculateHMAC(string timestamp, string jsonBody)
        {
            var message = $"{timestamp}.{jsonBody}";
            var keyBytes = Encoding.UTF8.GetBytes(_hmacSecret);
            var messageBytes = Encoding.UTF8.GetBytes(message);

            using var hmac = new HMACSHA256(keyBytes);
            var hashBytes = hmac.ComputeHash(messageBytes);
            
            var sb = new StringBuilder();
            foreach (var b in hashBytes)
            {
                sb.Append(b.ToString("x2"));
            }
            return sb.ToString();
        }
    }
}
