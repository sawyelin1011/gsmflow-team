using System;
using System.Net.Http;
using System.Threading.Tasks;

namespace GsmFlow.Ui.Services
{
    public class UpdateService
    {
        private readonly string _versionUrl = "https://api.gsmflow.com/version";
        
        public async Task<bool> CheckForUpdates(string currentVersion)
        {
            try
            {
                using var client = new HttpClient();
                var latestVersion = await client.GetStringAsync(_versionUrl);
                return latestVersion.Trim() != currentVersion;
            }
            catch
            {
                return false;
            }
        }
    }
}
