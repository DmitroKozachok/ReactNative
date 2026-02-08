using ReactNativeAPI.Interfaces;
using ReactNativeAPI.Models.Chat;
using ReactNativeAPI.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.SignalR;

namespace ReactNativeAPI.Hubs;

[Authorize]
public class ChatHub(IChatService chatService, IIdentityService identityService) : Hub
{
    public async Task JoinChat(long chatId)
    {
        var userId = await identityService.GetUserIdAsync();

        var isMember = await chatService.IsUserInChat(chatId, userId);
        if (!isMember)
            throw new HubException("You are not a member of this chat");

        await Groups.AddToGroupAsync(
            Context.ConnectionId,
            $"chat-{chatId}"
        );
    }

    public async Task SendMessage(SendMessageModel model)
    {
        var messageDto = await chatService.SendMessageAsync(model);

        await Clients.Group($"chat-{model.ChatId}")
            .SendAsync("ReceiveMessage", messageDto);
    }

    public async Task LeaveChat(long chatId)
    {
        await Groups.RemoveFromGroupAsync(
            Context.ConnectionId,
            $"chat-{chatId}"
        );
    }
}