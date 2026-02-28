import { StatusBar, View, KeyboardAvoidingView, Platform, useColorScheme } from "react-native";
import { useState, useEffect } from "react";
import { useGetMyChatsQuery } from "@/services/chatService";
import { useAppSelector } from "@/store";
import { createChatConnection } from "@/hubs/chatHub";
import ChatList from "@/components/chat/ChatList";
import ChatWindow from "@/components/chat/ChatWindow";
import { SafeAreaView } from "react-native-safe-area-context";

export default function JoinScreen() {
    const scheme = useColorScheme();
    const isDark = scheme === "dark";

    const { data: chats } = useGetMyChatsQuery();
    const { user } = useAppSelector(s => s.auth);

    const [activeChatId, setActiveChatId] = useState<number | null>(null);

    // Ініціалізація підключення SignalR (винесено в useEffect для стабільності)
    useEffect(() => {
        if (!user?.token) return;

        const connection = createChatConnection(user.token);
        connection.start()
            .then(() => console.log("SignalR Connected"))
            .catch(err => console.log("SignalR Connection Error: ", err));

        return () => {
            // Опціонально можна додати логіку закриття з'єднання при виході
        };
    }, [user?.token]);

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : undefined}
            className={`flex-1 ${isDark ? "bg-[#0B0B12]" : "bg-[#F5F3FF]"}`}
        >
            <StatusBar barStyle={isDark ? "light-content" : "dark-content"} />

            <SafeAreaView className="flex-1 flex-row">
                {/* Sidebar: Список чатів */}
                <View
                    className={`max-w-[300px] w-1/3 border-r ${
                        isDark ? "border-purple-900 bg-[#0B0B12]" : "border-purple-200 bg-[#F5F3FF]"
                    }`}
                >
                    <ChatList
                        chats={chats ?? []}
                        activeChatId={activeChatId}
                        onSelect={setActiveChatId}
                    />
                </View>

                {/* Основна область: Вікно повідомлень */}
                <View className={`flex-1 ${isDark ? "bg-[#1A0133]" : "bg-[#EDE9FE]"}`}>
                    <ChatWindow chatId={activeChatId} />
                </View>
            </SafeAreaView>
        </KeyboardAvoidingView>
    );
}