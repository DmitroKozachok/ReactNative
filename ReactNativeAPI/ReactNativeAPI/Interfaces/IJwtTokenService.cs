using ReactNativeAPI.Entities.Identity;

namespace ReactNativeAPI.Interfaces;

public interface IJWTTokenService
{
    Task<string> CreateTokenAsync(UserEntity user);
}
