using System;
using System.Collections.Generic;
using System.Collections.ObjectModel;
using System.ComponentModel;
using System.IO;
using System.Linq;
using System.Runtime.CompilerServices;
using System.Threading.Tasks;
using System.Windows.Input;
using System.Windows.Controls;
using Microsoft.Win32;
using GsmFlow.Client;
using GsmFlow.Ui.Services;

namespace GsmFlow.Ui.ViewModels
{
    public class OperationViewModel
    {
        public string Name { get; set; }
        public string Description { get; set; }
        public bool RequiresFile { get; set; }
        public int CreditCost { get; set; }
        public Func<string, string, Task<bool>> Action { get; set; }
    }

    public class MainViewModel : INotifyPropertyChanged
    {
        private readonly GsmCoreService _coreService;
        private GsmFlowClient _apiClient;
        
        private string _status = "Ready";
        private string _email = "user@example.com";
        private decimal? _balance = 0;
        private bool _isLoggedIn;
        private string _logOutput = "--- GSMFlow Log Started ---\n";
        private string _selectedChipset;
        private OperationViewModel _selectedOperation;
        private string _selectedFile;
        private string _selectedDevice;

        public MainViewModel()
        {
            _coreService = new GsmCoreService();
            _coreService.Init();
            
            // Hardcoded for now
            _apiClient = new GsmFlowClient("http://localhost:3001", "gsmflow_shared_secret_2026");
            
            Chipsets = new ObservableCollection<string> { "Qualcomm", "MediaTek", "Unisoc", "Samsung", "Apple" };
            Operations = new ObservableCollection<OperationViewModel>();

            LoginCommand = new RelayCommand<object>(async (p) => await Login(p));
            RefreshDevicesCommand = new RelayCommand<object>((p) => RefreshDevices());
            SelectFileCommand = new RelayCommand<object>((p) => SelectFile());
            ExecuteCommand = new RelayCommand<object>(async (p) => {
                if (p is OperationViewModel op) SelectedOperation = op;
                await ExecuteOperation();
            });
            
            SelectedChipset = Chipsets.First();
            RefreshDevices();
        }

        public string Status
        {
            get => _status;
            set { _status = value; OnPropertyChanged(); }
        }

        public string Email
        {
            get => _email;
            set { _email = value; OnPropertyChanged(); }
        }

        public decimal? Balance
        {
            get => _balance;
            set { _balance = value; OnPropertyChanged(); }
        }

        public bool IsLoggedIn
        {
            get => _isLoggedIn;
            set { _isLoggedIn = value; OnPropertyChanged(); }
        }

        public string LogOutput
        {
            get => _logOutput;
            set { _logOutput = value; OnPropertyChanged(); }
        }

        public ObservableCollection<string> Devices { get; } = new ObservableCollection<string>();

        public string SelectedDevice
        {
            get => _selectedDevice;
            set { _selectedDevice = value; OnPropertyChanged(); }
        }

        public ObservableCollection<string> Chipsets { get; }
        
        public string SelectedChipset
        {
            get => _selectedChipset;
            set 
            { 
                _selectedChipset = value; 
                OnPropertyChanged(); 
                UpdateOperations(); 
            }
        }

        public ObservableCollection<OperationViewModel> Operations { get; }
        
        public OperationViewModel SelectedOperation
        {
            get => _selectedOperation;
            set { _selectedOperation = value; OnPropertyChanged(); }
        }

        public string SelectedFile
        {
            get => _selectedFile;
            set { _selectedFile = value; OnPropertyChanged(); }
        }

        public ICommand LoginCommand { get; }
        public ICommand RefreshDevicesCommand { get; }
        public ICommand SelectFileCommand { get; }
        public ICommand ExecuteCommand { get; }

        private void Log(string msg)
        {
            LogOutput += $"[{DateTime.Now:HH:mm:ss}] {msg}\n";
        }

        private void UpdateOperations()
        {
            Operations.Clear();
            if (SelectedChipset == "Qualcomm")
            {
                Operations.Add(new OperationViewModel { Name = "Sahara Handshake", Description = "Connect to device in EDL mode", Action = (d, f) => Task.FromResult(_coreService.QualcommHandshake(d)) });
                Operations.Add(new OperationViewModel { Name = "FRP Bypass", Description = "Bypass Factory Reset Protection", CreditCost = 10, Action = async (d, f) => await PerformCreditOperation(d, "qualcomm_frp_bypass", () => true) });
            }
            else if (SelectedChipset == "MediaTek")
            {
                Operations.Add(new OperationViewModel { Name = "Brom Handshake", Description = "Connect to device in BROM mode", Action = (d, f) => Task.FromResult(_coreService.MediaTekHandshake(d)) });
                Operations.Add(new OperationViewModel { Name = "Read Info", Description = "Read device information", Action = (d, f) => {
                    ushort id = _coreService.MediaTekGetId(d);
                    Log($"MediaTek: Chip ID is 0x{id:X4}");
                    return Task.FromResult(id != 0);
                } });
            }
            else if (SelectedChipset == "Unisoc")
            {
                Operations.Add(new OperationViewModel { Name = "BSL Connect", Description = "Connect to Spreadtrum bootloader", Action = (d, f) => Task.FromResult(_coreService.UnisocHandshake(d)) });
            }
            else if (SelectedChipset == "Samsung")
            {
                Operations.Add(new OperationViewModel { Name = "Loke Connect", Description = "Connect to Samsung Download Mode", Action = (d, f) => Task.FromResult(_coreService.SamsungHandshake(d)) });
                Operations.Add(new OperationViewModel { Name = "Flash Partition", Description = "Flash a single partition", RequiresFile = true, Action = (d, f) => Task.FromResult(_coreService.SamsungFlash(d, "RECOVERY", File.ReadAllBytes(f))) });
            }
            else if (SelectedChipset == "Apple")
            {
                Operations.Add(new OperationViewModel { 
                    Name = "Checkm8 Handshake", 
                    Description = "Trigger checkm8 exploit handshake on A7-A11 devices", 
                    Action = (d, f) => {
                        ulong ecid = 0;
                        if (d.Contains("[ECID: "))
                        {
                            var parts = d.Split(new string[] { "[ECID: ", "]" }, StringSplitOptions.RemoveEmptyEntries);
                            if (parts.Length >= 2)
                            {
                                ulong.TryParse(parts[1], out ecid);
                            }
                        }
                        return Task.FromResult(_coreService.AppleHandshake(ecid));
                    } 
                });
            }
            SelectedOperation = Operations.FirstOrDefault();
        }

        private async Task<bool> PerformCreditOperation(string device, string opCode, Func<bool> localAction)
        {
            if (!IsLoggedIn || Balance < 10)
            {
                Log("Error: Insufficient credits or not logged in.");
                return false;
            }

            Log($"Requesting token for {opCode}...");
            try 
            {
                var response = await _apiClient.RequestUnlockTokenAsync("1234567890", "SN_MOCK", opCode);
                Log("Server authorized operation.");
                bool success = localAction();
                if (success)
                {
                    Balance = await _apiClient.GetBalanceAsync();
                }
                return success;
            }
            catch (Exception ex)
            {
                Log("Credit operation failed: " + ex.Message);
                return false;
            }
        }

        private async Task Login(object parameter)
        {
            var passwordBox = parameter as PasswordBox;
            if (passwordBox == null) return;

            string password = passwordBox.Password;
            Status = "Logging in...";
            Log("Attempting login for " + Email);

            try 
            {
                if (await _apiClient.LoginAsync(Email, password))
                {
                    IsLoggedIn = true;
                    Balance = await _apiClient.GetBalanceAsync();
                    Status = "Logged in successfully.";
                    Log("Login successful. Balance: " + Balance);
                }
                else
                {
                    Status = "Login failed.";
                    Log("Login failed: Invalid credentials.");
                }
            }
            catch (Exception ex)
            {
                Status = "Connection error.";
                Log("Login error: " + ex.Message);
            }
        }

        private void RefreshDevices()
        {
            Log("Refreshing device list...");
            Devices.Clear();
            var list = _coreService.GetDeviceList();
            var ports = list.Split(new[] { '\n' }, StringSplitOptions.RemoveEmptyEntries);
            foreach (var p in ports)
            {
                Devices.Add(p.Trim());
            }

            var appleList = _coreService.GetAppleDeviceList();
            var appleDevices = appleList.Split(new[] { '\n' }, StringSplitOptions.RemoveEmptyEntries);
            foreach (var a in appleDevices)
            {
                Devices.Add(a.Trim());
            }

            Status = $"Found {Devices.Count} devices.";
            Log($"Found {Devices.Count} devices.");
            SelectedDevice = Devices.FirstOrDefault();
        }

        private void SelectFile()
        {
            var dialog = new OpenFileDialog();
            if (dialog.ShowDialog() == true)
            {
                SelectedFile = dialog.FileName;
                Log("Selected file: " + SelectedFile);
            }
        }

        private async Task ExecuteOperation()
        {
            if (SelectedOperation == null) return;
            if (string.IsNullOrEmpty(SelectedDevice))
            {
                Status = "No device selected.";
                return;
            }
            if (SelectedOperation.RequiresFile && string.IsNullOrEmpty(SelectedFile))
            {
                Status = "Operation requires a file.";
                return;
            }

            Status = $"Executing {SelectedOperation.Name}...";
            Log($"Starting {SelectedOperation.Name} on {SelectedDevice}...");
            
            try 
            {
                bool success = await SelectedOperation.Action(SelectedDevice, SelectedFile);
                Status = success ? "Operation successful." : "Operation failed.";
                Log(Status);
            }
            catch (Exception ex)
            {
                Status = "Execution error.";
                Log("Error: " + ex.Message);
            }
        }

        public event PropertyChangedEventHandler PropertyChanged;
        protected void OnPropertyChanged([CallerMemberName] string name = null)
        {
            PropertyChanged?.Invoke(this, new PropertyChangedEventArgs(name));
        }
    }

    public class RelayCommand<T> : ICommand
    {
        private readonly Action<T> _execute;
        private readonly Func<T, bool> _canExecute;

        public RelayCommand(Action<T> execute, Func<T, bool> canExecute = null)
        {
            _execute = execute;
            _canExecute = canExecute;
        }

        public bool CanExecute(object parameter) => _canExecute == null || _canExecute((T)parameter);
        public void Execute(object parameter) => _execute((T)parameter);
        public event EventHandler CanExecuteChanged;
    }
}
