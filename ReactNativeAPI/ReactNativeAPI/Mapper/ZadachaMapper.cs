using AutoMapper;
using ReactNativeAPI.Entities;
using ReactNativeAPI.Models.Zadachi;

namespace ReactNativeAPI.Mapper;

public class ZadachaMapper : Profile
{
    public ZadachaMapper()
    {
        CreateMap<ZadachaItemModel, ZadachaEntity>().ReverseMap();
        CreateMap<ZadachaCreateModel, ZadachaEntity>()
            .ForMember(dest => dest.Image, opt => opt.Ignore());
        CreateMap<ZadachaUpdateModel, ZadachaEntity>()
            .ForMember(dest => dest.Id, opt => opt.Ignore())
            .ForMember(dest => dest.Image, opt => opt.Ignore());
    }
}
