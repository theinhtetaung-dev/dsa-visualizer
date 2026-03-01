using Microsoft.JSInterop;

namespace DSA_Visualizer.Blazor.Services
{
    public class ThemeService
    {
        private readonly IJSRuntime _jsRuntime;
        private bool _isDarkMode;

        public event Action? OnThemeChanged;

        public ThemeService(IJSRuntime jsRuntime)
        {
            _jsRuntime = jsRuntime;
        }

        public bool IsDarkMode => _isDarkMode;

        public async Task InitializeAsync()
        {
            var theme = await _jsRuntime.InvokeAsync<string>("localStorage.getItem", "theme");
            if (string.IsNullOrEmpty(theme))
            {
                // Fallback to system preference if no saved theme
                _isDarkMode = await _jsRuntime.InvokeAsync<bool>("eval", "window.matchMedia('(prefers-color-scheme: dark)').matches");
            }
            else
            {
                _isDarkMode = theme == "dark";
            }
            await ApplyTheme();
        }

        public async Task ToggleThemeAsync()
        {
            _isDarkMode = !_isDarkMode;
            await _jsRuntime.InvokeVoidAsync("localStorage.setItem", "theme", _isDarkMode ? "dark" : "light");
            await ApplyTheme();
            OnThemeChanged?.Invoke();
        }

        private async Task ApplyTheme()
        {
            if (_isDarkMode)
            {
                await _jsRuntime.InvokeVoidAsync("eval", "document.documentElement.classList.add('dark')");
            }
            else
            {
                await _jsRuntime.InvokeVoidAsync("eval", "document.documentElement.classList.remove('dark')");
            }
        }
    }
}
