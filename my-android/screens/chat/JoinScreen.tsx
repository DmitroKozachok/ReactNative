import { StatusBar, View, KeyboardAvoidingView, Platform } from "react-native";
import { useState, useEffect } from "react";
import { useGetMyChatsQuery } from "@/services/chatService";
import { useAppSelector } from "@/store";
import { createChatConnection } from "@/hubs/chatHub";
import ChatList from "@/components/chat/ChatList";
import ChatWindow from "@/components/chat/ChatWindow";
import { SafeAreaView } from "react-native-safe-area-context";

export default function JoinScreen() {
    const { data: chats } = useGetMyChatsQuery();
    const { user } = useAppSelector(s => s.auth);

    const [activeChatId, setActiveChatId] = useState<number | null>(null);

    useEffect(() => {
        if (!user?.token) return;
        createChatConnection(user.token).start();
    }, [user?.token]);

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : undefined}
            className="flex-1 bg-[#F5F3FF] dark:bg-[#0B0B12]"
        >
            <StatusBar barStyle="default" />
            <SafeAreaView className="flex-1 flex-row">
                {/* Список чатів */}
                <View className="max-w-[280px] w-1/3 border-r border-purple-700 dark:border-purple-400 bg-[#F5F3FF] dark:bg-[#0B0B12]">
                    <ChatList
                        chats={chats ?? []}
                        activeChatId={activeChatId}
                        onSelect={setActiveChatId}
                    />
                </View>

                {/* Вікно чату */}
                <View className="flex-1 bg-[#EDE9FE] dark:bg-[#1A0133]">
                    <ChatWindow chatId={activeChatId} />
                </View>
            </SafeAreaView>
        </KeyboardAvoidingView>
    );
}
