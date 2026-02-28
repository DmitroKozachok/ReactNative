import { View, Text, StatusBar, TouchableOpacity, Image, ScrollView, useColorScheme } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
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
            <View className="absolute w-full h-full" pointerEvents="none">
                <View
                    style={{
                        position: "absolute",
                        width: 250,
                        height: 250,
                        borderRadius: 125,
                        backgroundColor: "rgba(124, 58, 237, 0.2)",
                        top: -70,
                        left: -70,
                    }}
                />
                <View
                    style={{
                        position: "absolute",
                        width: 200,
                        height: 200,
                        borderRadius: 100,
                        backgroundColor: "rgba(139, 92, 246, 0.15)",
                        bottom: 100,
                        right: -50,
                    }}
                />
            </View>

            <SafeAreaView className="flex-1 px-8">
                <ScrollView
                    showsVerticalScrollIndicator={false}
                    keyboardShouldPersistTaps="handled"
                    contentContainerStyle={{ paddingBottom: 40, flexGrow: 1 }}
                >
                    {/* Header Section */}
                    <View className="items-center mt-10">
                        <View
                            className={`px-5 py-2 rounded-full mb-6 border ${isDark ? "border-purple-800 bg-purple-900/10" : "border-purple-200 bg-purple-50"}`}
                        >
                            <Text className="text-purple-500 dark:text-purple-400 text-[10px] font-bold tracking-[3px] uppercase">
                                чат система
                            </Text>
                        </View>

                        <Text className={`text-4xl font-black tracking-tighter text-center ${isDark ? "text-white" : "text-zinc-900"}`}>
                            Привіт, <Text className="text-purple-500">{user?.name ?? "Гість"}</Text>
                        </Text>

                        <View className="h-[3px] w-14 bg-purple-500 my-6 rounded-full" />

                        <Text className={`text-center text-lg leading-7 font-medium px-4 ${isDark ? "text-zinc-400" : "text-zinc-500"}`}>
                            Обери дію та приєднуйся до чатів просто зараз!
                        </Text>
                    </View>

                    {/* Mascot / Avatar with Edit Button */}
                    <View className="items-center my-12">
                        <View className="relative">
                            <View
                                className={`w-44 h-44 rounded-full items-center justify-center overflow-hidden border-2 ${isDark ? "border-purple-900/50 bg-purple-900/10" : "border-purple-100 bg-purple-50"}`}
                                style={{
                                    shadowColor: "#7C3AED",
                                    shadowOpacity: 0.3,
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
                                    <Text className="text-7xl">👤</Text>
                                )}
                            </View>

                            {/* Edit Profile Button */}
                            <TouchableOpacity
                                activeOpacity={0.85}
                                onPress={() => router.push("/profile")}
                                className="absolute bottom-1 right-1 w-12 h-12 rounded-full bg-purple-500 items-center justify-center shadow-xl border-4 border-white dark:border-[#0B0B12]"
                            >
                                <Text className="text-xl">✏️</Text>
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* Action Buttons */}
                    <View className="gap-y-5">
                        {/* Create Chat - 3D Effect Button */}
                        <View className="relative">
                            <View className="absolute top-1 left-0 right-0 bottom-[-4] bg-purple-800 rounded-2xl" />
                            <TouchableOpacity
                                activeOpacity={0.9}
                                onPress={() => router.push("/chat/create")}
                                className="bg-purple-600 py-5 rounded-2xl items-center"
                            >
                                <Text className="text-white text-xl font-bold tracking-tight">Створити новий чат</Text>
                            </TouchableOpacity>
                        </View>

                        {/* Join Chat */}
                        <TouchableOpacity
                            activeOpacity={0.8}
                            onPress={() => router.push("/chat/join")}
                            className={`py-5 rounded-2xl items-center border-2 ${isDark ? "border-purple-900/50 bg-purple-900/5" : "border-purple-200 bg-white"}`}
                        >
                            <Text className={`text-lg font-bold ${isDark ? "text-purple-300" : "text-zinc-900"}`}>
                                Підключитися до чату
                            </Text>
                        </TouchableOpacity>

                        {/* Logout */}
                        <TouchableOpacity
                            activeOpacity={0.8}
                            onPress={onLogout}
                            className={`py-5 rounded-2xl items-center border ${isDark ? "border-red-900/30 bg-red-900/10" : "border-red-200 bg-red-50"}`}
                        >
                            <Text className="text-red-500 text-lg font-bold tracking-tight">Вийти з аккаунту</Text>
                        </TouchableOpacity>
                    </View>
                </ScrollView>
            </SafeAreaView>
        </View>
    );
}