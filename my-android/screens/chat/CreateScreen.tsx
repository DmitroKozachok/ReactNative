import React, { useMemo } from "react";
import {
    View,
    Text,
    StatusBar,
    TouchableOpacity,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
    useColorScheme,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";

import { InputField } from "@/components/form/InputField";
import { useForm } from "@/hooks/useForm";
import {
    useGetChatTypesQuery,
    useGetUsersQuery,
    useCreateChatMutation,
} from "@/services/chatService";
import { IChatCreate } from "@/types/chat/IChatCreate";

export default function CreateChatScreen() {
    const scheme = useColorScheme();
    const isDark = scheme === "dark";

    const { data: chatTypes } = useGetChatTypesQuery();
    const { data: users } = useGetUsersQuery();
    const [createChat, { isLoading }] = useCreateChatMutation();

    const { form, setForm, onChange } = useForm<IChatCreate>({
        name: "",
        chatTypeId: 0,
        userIds: [],
    });

    const selectedType = useMemo(
        () => chatTypes?.find((t) => t.id === form.chatTypeId),
        [chatTypes, form.chatTypeId]
    );

    const isPrivate = selectedType?.typeName === "Private";

    const toggleUser = (userId: number) => {
        setForm((prev) => {
            if (isPrivate) return { ...prev, userIds: [userId] };
            return prev.userIds.includes(userId)
                ? { ...prev, userIds: prev.userIds.filter((id) => id !== userId) }
                : { ...prev, userIds: [...prev.userIds, userId] };
        });
    };

    const onSubmit = async () => {
        if (!form.name || !form.chatTypeId) return;

        if (isPrivate && form.userIds.length !== 1) {
            alert("Для приватного чату оберіть одного користувача");
            return;
        }

        try {
            await createChat(form).unwrap();
            router.replace(`/chat/join`);
        } catch (e) {
            console.log("Create chat error:", e);
        }
    };

    return (
        <View className={`flex-1 ${isDark ? "bg-[#0B0B12]" : "bg-[#F5F3FF]"}`}>
            <StatusBar barStyle={isDark ? "light-content" : "dark-content"} />

            {/* Floating Glow */}
            <View className="absolute w-full h-full">
                <View
                    style={{
                        position: "absolute",
                        width: 200,
                        height: 200,
                        borderRadius: 100,
                        backgroundColor: "rgba(124, 58, 237, 0.3)",
                        top: -50,
                        left: -50,
                    }}
                />
                <View
                    style={{
                        position: "absolute",
                        width: 150,
                        height: 150,
                        borderRadius: 75,
                        backgroundColor: "rgba(124, 58, 237, 0.2)",
                        top: 250,
                        right: -30,
                    }}
                />
                <View
                    style={{
                        position: "absolute",
                        width: 250,
                        height: 250,
                        borderRadius: 125,
                        backgroundColor: "rgba(124, 58, 237, 0.15)",
                        bottom: -100,
                        left: -50,
                    }}
                />
            </View>

            <SafeAreaView className="flex-1 p-6">
                <KeyboardAvoidingView
                    style={{ flex: 1 }}
                    behavior={Platform.OS === "ios" ? "padding" : "height"}
                >
                    <ScrollView
                        keyboardShouldPersistTaps="handled"
                        contentContainerStyle={{ paddingBottom: 40 }}
                    >
                        {/* Header */}
                        <View className="items-center mt-4">
                            <View
                                className={`px-5 py-2 rounded-full mb-4 border ${
                                    isDark ? "border-purple-700" : "border-purple-300"
                                }`}
                                style={{
                                    backgroundColor: isDark ? "rgba(124,58,237,0.08)" : "rgba(124,58,237,0.08)",
                                }}
                            >
                                <Text className="text-purple-400 dark:text-purple-300 text-[11px] font-bold tracking-[2px] uppercase">
                                    Створи свій чат
                                </Text>
                            </View>

                            <Text
                                className={`text-4xl font-black tracking-tight text-center ${
                                    isDark ? "text-white" : "text-zinc-900"
                                }`}
                            >
                                Новий чат
                            </Text>

                            <View className="h-[3px] w-16 bg-purple-500 my-6 rounded-full shadow-lg" />

                            <Text
                                className={`text-center text-lg leading-7 font-medium px-6 ${
                                    isDark ? "text-zinc-400" : "text-zinc-500"
                                }`}
                            >
                                Обери тип та учасників для свого чату
                            </Text>
                        </View>

                        {/* Назва чату */}
                        <View className="mt-8">
                            <InputField placeholder="Назва чату" value={form.name} onChangeText={onChange("name")} />
                        </View>

                        {/* Тип чату */}
                        <View className="mt-8">
                            <Text className="text-zinc-600 dark:text-zinc-400 mb-2 font-medium">Тип чату</Text>
                            <View className="flex-row gap-3">
                                {chatTypes?.map((type) => (
                                    <TouchableOpacity
                                        key={type.id}
                                        onPress={() =>
                                            setForm((prev) => ({ ...prev, chatTypeId: type.id, userIds: [] }))
                                        }
                                        className={`px-4 py-3 rounded-xl border ${
                                            form.chatTypeId === type.id
                                                ? "bg-emerald-500 border-emerald-500"
                                                : "border-zinc-300 dark:border-zinc-700"
                                        }`}
                                    >
                                        <Text
                                            className={
                                                form.chatTypeId === type.id ? "text-white font-semibold" : "text-zinc-700 dark:text-zinc-300"
                                            }
                                        >
                                            {type.typeName}
                                        </Text>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        </View>

                        {/* Учасники */}
                        <View className="mt-8">
                            <Text className="text-zinc-600 dark:text-zinc-400 mb-2 font-medium">Учасники</Text>
                            <View className="gap-2">
                                {users?.map((user) => {
                                    const selected = form.userIds.includes(user.id);
                                    return (
                                        <TouchableOpacity
                                            key={user.id}
                                            onPress={() => toggleUser(user.id)}
                                            className={`px-4 py-3 rounded-xl border ${
                                                selected ? "bg-emerald-500 border-emerald-500" : "border-zinc-300 dark:border-zinc-700"
                                            }`}
                                        >
                                            <Text className={selected ? "text-white font-semibold" : "text-zinc-800 dark:text-zinc-200"}>
                                                {user.name}
                                            </Text>
                                        </TouchableOpacity>
                                    );
                                })}
                            </View>

                            {isPrivate && (
                                <Text className="text-xs text-zinc-400 mt-2">Приватний чат — лише один учасник</Text>
                            )}
                        </View>

                        {/* Кнопка створення */}
                        <View className="mt-10">
                            <TouchableOpacity
                                className="py-5 rounded-2xl items-center shadow-md"
                                activeOpacity={0.85}
                                style={{
                                    backgroundColor: "#7C3AED",
                                    shadowColor: "#7C3AED",
                                    shadowOpacity: 0.5,
                                    shadowRadius: 12,
                                    elevation: 5,
                                }}
                                onPress={onSubmit}
                                disabled={isLoading}
                            >
                                <Text className="text-white text-xl font-bold">
                                    {isLoading ? "Створення..." : "Створити чат"}
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </ScrollView>
                </KeyboardAvoidingView>
            </SafeAreaView>
        </View>
    );
}
