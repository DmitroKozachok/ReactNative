using ReactNativeAPI.Models.Auth;

namespace ReactNativeAPI.Interfaces;

public interface IAuthService
{
    public Task<string> LoginAsync(LoginModel model);
    public Task<string> RegisterAsync(RegisterModel model);
    public Task<string> EditProfileAsync(EditProfileModel model);
}
