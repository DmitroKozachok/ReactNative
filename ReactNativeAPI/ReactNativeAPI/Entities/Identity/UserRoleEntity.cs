using Microsoft.AspNetCore.Identity;

namespace ReactNativeAPI.Entities.Identity;

public class UserRoleEntity : IdentityUserRole<long>
{
    public virtual UserEntity? User { get; set; }
    public virtual RoleEntity? Role { get; set; }
}
