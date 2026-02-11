import { FC } from "react";
import { View, Text, TouchableOpacity, ScrollView, useColorScheme } from "react-native";
import { IChatListItem } from "@/types/chat/IChatListItem";

interface ChatListProps {
    chats: IChatListItem[];
    activeChatId: number | null;
    onSelect: (id: number) => void;
}

const ChatList: FC<ChatListProps> = ({ chats, activeChatId, onSelect }) => {
    const scheme = useColorScheme();
    const isDark = scheme === "dark";

    return (
        <ScrollView className="flex-1 p-3 bg-[#F5F3FF] dark:bg-[#0B0B12]">
            {chats.map(chat => {
                const isActive = chat.chatId === activeChatId;

                return (
                    <View key={chat.chatId} style={{ marginBottom: 8 }}>
                        <TouchableOpacity
                            onPress={() => onSelect(chat.chatId)}
                            className={`p-3 rounded-xl ${isActive ? "bg-purple-500" : isDark ? "bg-[#1A0133]" : "bg-[#EDE9FE]"}`}
                        >
                            <Text className={isActive ? "text-white font-semibold" : isDark ? "text-purple-300" : "text-purple-700"}>
                                {chat.name}
                            </Text>
                        </TouchableOpacity>
                    </View>
                );
            })}
        </ScrollView>
    );
};

export default ChatList;
