import { FC, useEffect, useRef, useState, useMemo } from "react";
import { View, Text, ScrollView, TouchableOpacity, Image, useColorScheme } from "react-native";

import { InputField } from "@/components/form/InputField";
import { useForm } from "@/hooks/useForm";
import { getChatConnection } from "@/hubs/chatHub";
import { useGetChatMessagesQuery, useAmIAdminQuery } from "@/services/chatService";
import { IMessageItem } from "@/types/chat/IMessageItem";
import EditChatModal from "./EditChatModal";
import { IMAGE_URL } from "@/constants/Urls";

interface ChatWindowProps {
    chatId: number | null;
}

const ChatWindow: FC<ChatWindowProps> = ({ chatId }) => {
    const scrollRef = useRef<ScrollView>(null);
    const scheme = useColorScheme();
    const isDark = scheme === "dark";

    // Отримання історії повідомлень
    const { data: history, isFetching } = useGetChatMessagesQuery(chatId ?? 0, {
        skip: !chatId,
        refetchOnMountOrArgChange: true,
    });

    // Перевірка прав адміна
    const { data: isAdmin } = useAmIAdminQuery(chatId ?? 0, {
        skip: !chatId,
    });

    const [realtimeMessages, setRealtimeMessages] = useState<IMessageItem[]>([]);
    const [editVisible, setEditVisible] = useState(false);
    const msgForm = useForm<{ message: string }>({ message: "" });

    // Об'єднання історії та нових повідомлень без дублікатів
    const messages = useMemo(() => {
        const base = history ?? [];
        if (realtimeMessages.length === 0) return base;

        const ids = new Set(base.map(m => m.id));
        const uniqueRealtime = realtimeMessages.filter(m => !ids.has(m.id));

        return [...base, ...uniqueRealtime];
    }, [history, realtimeMessages]);

    useEffect(() => {
        if (!chatId) return;

        const connection = getChatConnection();
        if (!connection) return;

        // Вхід в кімнату
        connection.invoke("JoinChat", chatId);

        const handler = (msg: IMessageItem) => {
            setRealtimeMessages(prev => {
                if (prev.some(m => m.id === msg.id && msg.id !== undefined)) return prev;
                return [...prev, msg];
            });
        };

        connection.on("ReceiveMessage", handler);

        // Обробка авто-перепідключення
        connection.onreconnected(() => {
            connection.invoke("JoinChat", chatId);
        });

        return () => {
            connection.invoke("LeaveChat", chatId);
            connection.off("ReceiveMessage", handler);
            setRealtimeMessages([]); // Очищення при зміні чату
        };
    }, [chatId]);

    const sendMessage = () => {
        const text = msgForm.form.message.trim();
        if (!text || !chatId) return;

        const connection = getChatConnection();
        if (!connection) return;

        connection.invoke("SendMessage", { chatId, message: text });
        msgForm.setForm({ message: "" });
    };

    if (!chatId) {
        return (
            <View className="flex-1 items-center justify-center">
                <Text className={isDark ? "text-purple-300" : "text-purple-700"}>Оберіть чат</Text>
            </View>
        );
    }

    return (
        <View className="flex-1">
            {/* Header */}
            <View className={`flex-row items-center justify-between p-3 border-b ${isDark ? "border-purple-700" : "border-purple-300"}`}>
                <Text className={isDark ? "text-purple-300 text-lg font-semibold" : "text-purple-700 text-lg font-semibold"}>
                    Чат {isFetching && "..."}
                </Text>

                {isAdmin && (
                    <TouchableOpacity
                        onPress={() => setEditVisible(true)}
                        className="px-3 py-1 bg-purple-500 rounded-lg"
                    >
                        <Text className="text-white font-semibold">Редагувати</Text>
                    </TouchableOpacity>
                )}
            </View>

            {/* Messages List */}
            <ScrollView
                ref={scrollRef}
                className={`${isDark ? "bg-[#1A0133]" : "bg-[#EDE9FE]"} flex-1 p-4`}
                contentContainerStyle={{ paddingBottom: 20, gap: 8 }}
                keyboardShouldPersistTaps="handled"
                onContentSizeChange={() => scrollRef.current?.scrollToEnd({ animated: true })}
            >
                {messages.map((m, i) => (
                    <View
                        key={m.id ?? `msg-${i}`}
                        className={`p-3 rounded-xl self-start max-w-[85%] flex-row items-start gap-2 ${isDark ? "bg-[#3B0A78]" : "bg-[#DDD6FE]"}`}
                    >
                        <Image
                            source={{ uri: `${IMAGE_URL}100_${m.userImage}` }}
                            className="w-10 h-10 rounded-full"
                        />
                        <View className="flex-1">
                            <Text className={isDark ? "text-purple-300 font-semibold mb-1" : "text-purple-700 font-semibold mb-1"}>
                                {m.userName || "Користувач"}
                            </Text>
                            <Text className={isDark ? "text-white" : "text-purple-900"}>{m.message}</Text>
                        </View>
                    </View>
                ))}
            </ScrollView>

            {/* Input Area */}
            <View className={`flex-row p-2 border-t items-end gap-2 ${isDark ? "border-purple-700" : "border-purple-300"}`}>
                <View className="flex-1">
                    <InputField
                        placeholder="Напишіть повідомлення..."
                        value={msgForm.form.message}
                        onChangeText={msgForm.onChange("message")}
                        onSubmitEditing={sendMessage}
                    />
                </View>

                <TouchableOpacity
                    onPress={sendMessage}
                    className="bg-purple-500 px-4 py-3 rounded-xl"
                >
                    <Text className="text-white font-semibold">OK</Text>
                </TouchableOpacity>
            </View>

            <EditChatModal
                chatId={chatId}
                visible={editVisible}
                onClose={() => setEditVisible(false)}
            />
        </View>
    );
};

export default ChatWindow;