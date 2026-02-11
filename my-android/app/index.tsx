import React from "react";
import { Text, View, StatusBar, TouchableOpacity, ScrollView, useColorScheme } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router, Redirect } from "expo-router";
import { useAppSelector } from "@/store";

export default function Index() {
    const scheme = useColorScheme();
    const isDark = scheme === "dark";

    const { user } = useAppSelector(state => state.auth);

    if (user) {
        return <Redirect href="/chat/home" />;
    }

    return (
        <View className={`flex-1 ${isDark ? "bg-[#0B0B12]" : "bg-[#F5F3FF]"}`}>
            <StatusBar barStyle={isDark ? "light-content" : "dark-content"} />

            {/* Floating Blur Circles */}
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
                        top: 300,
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

            <SafeAreaView className="flex-1 px-8 justify-between">
                <ScrollView
                    keyboardShouldPersistTaps="handled"
                    contentContainerStyle={{ paddingBottom: 10 }}
                    showsVerticalScrollIndicator={false}
                >
                    <View className="mb-5">

                        {/* Header */}
                        {/* Header / Tagline */}
                        <View className="items-center mt-10 py-16">

                            {/* Tagline */}
                            <View
                                className={`px-5 py-2 rounded-full mb-4 border ${isDark ? "border-purple-700" : "border-purple-300"}`}
                                style={{ backgroundColor: isDark ? "rgba(124,58,237,0.08)" : "rgba(124,58,237,0.08)" }}
                            >
                                <Text className="text-purple-400 dark:text-purple-300 text-[11px] font-bold tracking-[2px] uppercase">
                                    Твої повідомлення. Твої правила.
                                </Text>
                            </View>

                            {/* Main Title */}
                            <Text className={`text-5xl font-extrabold tracking-tight ${isDark ? "text-white" : "text-zinc-900"}`}>
                                Purple<Text className="text-purple-500">Chat</Text>
                            </Text>

                            {/* Glow Line */}
                            <View className="h-[3px] w-16 bg-purple-500 my-6 rounded-full shadow-lg" />

                            {/* Subtitle */}
                            <Text className={`text-center text-lg leading-7 font-medium px-6 ${isDark ? "text-zinc-400" : "text-zinc-500"}`}>
                                Увійди або зареєструйся та почни спілкуватися з друзями просто зараз!
                            </Text>
                        </View>

                        {/* Mascot */}
                        <View className="items-center my-10">
                            <View
                                className={`w-44 h-44 rounded-full items-center justify-center`}
                                style={{
                                    backgroundColor: isDark ? "rgba(124,58,237,0.08)" : "rgba(124,58,237,0.08)",
                                    shadowColor: "#7C3AED",
                                    shadowOpacity: 0.4,
                                    shadowRadius: 20,
                                    elevation: 8,
                                }}
                            >
                                <Text className="text-9xl">🛸</Text>
                            </View>
                        </View>

                        {/* Buttons */}
                        <View className="gap-y-5">
                            <TouchableOpacity
                                activeOpacity={0.85}
                                onPress={() => router.push("/login")}
                                className="py-4 rounded-2xl items-center"
                                style={{
                                    backgroundColor: "#7C3AED",
                                    shadowColor: "#7C3AED",
                                    shadowOpacity: 0.5,
                                    shadowRadius: 12,
                                    elevation: 5,
                                }}
                            >
                                <Text className="text-white text-lg font-semibold tracking-tight">
                                    Вхід до аккаунту
                                </Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                activeOpacity={0.85}
                                onPress={() => router.push("/register")}
                                className="py-4 rounded-2xl items-center"
                                style={{
                                    borderWidth: 1,
                                    borderColor: isDark ? "#5B21B6" : "#D8B4FE",
                                }}
                            >
                                <Text className={`text-lg font-semibold ${isDark ? "text-zinc-100" : "text-zinc-900"}`}>
                                    Створити профіль
                                </Text>
                            </TouchableOpacity>

                            <View className="items-center mt-2">
                                <Text className={`text-sm ${isDark ? "text-zinc-400" : "text-zinc-500"}`}>
                                    Вперше тут?{" "}
                                    <Text className="text-purple-500 font-bold">Ознайомитись</Text>
                                </Text>
                            </View>
                        </View>

                    </View>
                </ScrollView>
            </SafeAreaView>
        </View>
    );
}
