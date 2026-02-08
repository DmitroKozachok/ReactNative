namespace ReactNativeAPI.Interfaces;

public interface IIdentityService
{
    Task<long> GetUserIdAsync();
}
