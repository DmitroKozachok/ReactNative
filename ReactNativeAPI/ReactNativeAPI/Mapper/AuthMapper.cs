using AutoMapper;
using ReactNativeAPI.Entities.Identity;
using ReactNativeAPI.Models.Auth;
using ReactNativeAPI.Models.Seeder;

namespace ReactNativeAPI.Mapper;

public class AuthMapper : Profile
{
    public AuthMapper()
    {
        CreateMap<RegisterModel, UserEntity>()
                .ForMember(x => x.UserName, opt => opt.MapFrom(x => x.Email));
        CreateMap<SeederUserModel, UserEntity>()
                .ForMember(x => x.UserName, opt => opt.MapFrom(x => x.Email));
        CreateMap<EditProfileModel, UserEntity>()
                .ForMember(x => x.UserName, opt => opt.MapFrom(x => x.Email));
    }
}
