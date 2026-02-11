import { View, Text, StatusBar, TouchableOpacity, Image, ScrollView, useColorScheme } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { useAppSelector, useAppDispatch } from "@/store";
import { IMAGE_URL } from "@/constants/Urls";
import { logout } from "@/store/slices/authSlice";

export default function HomeScreen() {
    const scheme = useColorScheme();
    const isDark = scheme === "dark";

    const { user } = useAppSelector((state) => state.auth);
    const dispatch = useAppDispatch();

    const onLogout = () => {
        dispatch(logout());
        router.replace("/");
    };

    return (
        <View className={`flex-1 ${isDark ? "bg-[#0B0B12]" : "bg-[#F5F3FF]"}`}>
            <StatusBar barStyle={isDark ? "light-content" : "dark-content"} />

            {/* Floating Glow Circles */}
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
                    {/* ----- Tech-style Header ----- */}
                    <View className="items-center mt-10 py-4">
                        {/* Tagline */}
                        <View
                            className={`px-5 py-2 rounded-full mb-4 border ${isDark ? "border-purple-700" : "border-purple-300"}`}
                            style={{ backgroundColor: isDark ? "rgba(124,58,237,0.08)" : "rgba(124,58,237,0.08)" }}
                        >
                            <Text className="text-purple-400 dark:text-purple-300 text-[11px] font-bold tracking-[2px] uppercase">
                                Твої чати. Твої правила.
                            </Text>
                        </View>

                        {/* Greeting */}
                        <Text className={`text-4xl font-black tracking-tight text-center ${isDark ? "text-white" : "text-zinc-900"}`}>
                            Привіт, <Text className="text-purple-500">{user?.name ?? "Гість"}</Text>
                        </Text>

                        {/* Glow line */}
                        <View className="h-[3px] w-16 bg-purple-500 my-6 rounded-full shadow-lg" />

                        {/* Subtitle */}
                        <Text
                            className={`text-center text-lg leading-7 font-medium px-6 ${
                                isDark ? "text-zinc-400" : "text-zinc-500"
                            }`}
                        >
                            Обери дію та приєднуйся до чатів просто зараз!
                        </Text>
                    </View>

                    {/* Mascot / Avatar */}
                    <View className="items-center my-10">
                        <View
                            className="w-44 h-44 rounded-full items-center justify-center overflow-hidden"
                            style={{
                                backgroundColor: isDark ? "rgba(124,58,237,0.08)" : "rgba(124,58,237,0.08)",
                                shadowColor: "#7C3AED",
                                shadowOpacity: 0.4,
                                shadowRadius: 20,
                                elevation: 8,
                            }}
                        >
                            {user?.image && IMAGE_URL ? (
                                <Image
                                    source={{ uri: `${IMAGE_URL}400_${user.image}` }}
                                    className="w-full h-full"
                                    resizeMode="cover"
                                />
                            ) : (
                                <Text className="text-8xl">💬</Text>
                            )}
                        </View>
                    </View>

                    {/* Buttons */}
                    <View className="gap-y-5">
                        {/* Create Chat */}
                        <View className="relative">
                            <View className="absolute top-1 left-0 right-0 bottom-[-4] bg-purple-700 rounded-2xl" />
                            <TouchableOpacity
                                activeOpacity={0.85}
                                onPress={() => router.push("/chat/create")}
                                className="py-4 rounded-2xl items-center"
                                style={{
                                    backgroundColor: "#7C3AED",
                                    shadowColor: "#7C3AED",
                                    shadowOpacity: 0.5,
                                    shadowRadius: 12,
                                    elevation: 5,
                                }}
                            >
                                <Text className="text-white text-xl font-bold tracking-tight">Створити новий чат</Text>
                            </TouchableOpacity>
                        </View>

                        {/* Join Chat */}
                        <TouchableOpacity
                            activeOpacity={0.85}
                            onPress={() => router.push("/chat/join")}
                            className="py-4 rounded-2xl items-center"
                            style={{
                                borderWidth: 1,
                                borderColor: isDark ? "#5B21B6" : "#D8B4FE",
                            }}
                        >
                            <Text className={`text-lg font-semibold ${isDark ? "text-zinc-100" : "text-zinc-900"}`}>
                                Підключитися до чату
                            </Text>
                        </TouchableOpacity>

                        {/* Logout */}
                        <TouchableOpacity
                            activeOpacity={0.85}
                            onPress={onLogout}
                            className="py-4 rounded-2xl items-center"
                            style={{
                                borderWidth: 1,
                                borderColor: isDark ? "#991B1B" : "#F87171",
                                backgroundColor: isDark ? "rgba(220,38,38,0.1)" : "rgba(248,113,113,0.1)",
                            }}
                        >
                            <Text className="text-red-500 text-xl font-bold tracking-tight">Вийти з аккаунту</Text>
                        </TouchableOpacity>
                    </View>
                </ScrollView>
            </SafeAreaView>
        </View>
    );
}
