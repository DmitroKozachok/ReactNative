import React from "react";
import {
    View,
    Text,
    StatusBar,
    TouchableOpacity,
    KeyboardAvoidingView,
    Platform,
    useColorScheme,
    ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { InputField } from "@/components/form/InputField";
import { PasswordField } from "@/components/form/PasswordField";
import { router } from "expo-router";
import { useLoginMutation } from "@/services/authService";
import { ILogin } from "@/types/auth/ILogin";
import { useForm } from "@/hooks/useForm";

export default function LoginScreen() {
    const scheme = useColorScheme();
    const isDark = scheme === "dark";

    const { form, onChange } = useForm<ILogin>({
        email: "",
        password: "",
    });

    const [login, { isLoading }] = useLoginMutation();

    const onSubmit = async () => {
        try {
            await login(form).unwrap();
            router.replace("/chat/home");
        } catch (e) {
            console.log("Login error:", e);
        }
    };

    return (
        <View className={`flex-1 ${isDark ? "bg-[#0B0B12]" : "bg-[#F5F3FF]"}`}>
            <StatusBar barStyle={isDark ? "light-content" : "dark-content"} />

            {/* Background Aesthetic Blur Circles */}
            <View className="absolute w-full h-full" pointerEvents="none">
                <View
                    style={{
                        position: "absolute",
                        width: 250,
                        height: 250,
                        borderRadius: 125,
                        backgroundColor: isDark ? "rgba(124, 58, 237, 0.15)" : "rgba(124, 58, 237, 0.1)",
                        top: -50,
                        left: -50,
                    }}
                />
                <View
                    style={{
                        position: "absolute",
                        width: 200,
                        height: 200,
                        borderRadius: 100,
                        backgroundColor: "rgba(139, 92, 246, 0.1)",
                        bottom: 100,
                        right: -50,
                    }}
                />
            </View>

            <SafeAreaView className="flex-1">
                <KeyboardAvoidingView
                    style={{ flex: 1 }}
                    behavior={Platform.OS === "ios" ? "padding" : "height"}
                >
                    <ScrollView
                        showsVerticalScrollIndicator={false}
                        keyboardShouldPersistTaps="handled"
                        contentContainerStyle={{
                            flexGrow: 1,
                            justifyContent: "center",
                            paddingHorizontal: 24,
                            paddingBottom: 20,
                        }}
                    >
                        {/* Header */}
                        <View className="mb-12 items-center">
                            <Text
                                className={`text-5xl font-black tracking-tighter text-center ${
                                    isDark ? "text-white" : "text-zinc-900"
                                }`}
                            >
                                Вхід
                            </Text>
                            {/* Decorative line from the second version */}
                            <View className="h-[3px] w-14 bg-violet-500 my-5 rounded-full" />
                            <Text
                                className={`text-center text-lg leading-6 font-medium ${
                                    isDark ? "text-zinc-400" : "text-zinc-500"
                                }`}
                            >
                                Увійдіть у свій акаунт,{"\n"}щоб продовжити
                            </Text>
                        </View>

                        {/* Login Card (Violet Glow Effect) */}
                        <View
                            className="p-[1px] rounded-3xl overflow-hidden"
                            style={{ backgroundColor: isDark ? "#312E81" : "#C4B5FD" }}
                        >
                            <View
                                className={`p-6 rounded-[23px] ${
                                    isDark ? "bg-[#11111A]" : "bg-white"
                                }`}
                                style={{
                                    shadowColor: "#7C3AED",
                                    shadowOpacity: 0.3,
                                    shadowRadius: 25,
                                    elevation: 10,
                                }}
                            >
                                <View className="gap-y-4">
                                    <InputField
                                        placeholder="Пошта"
                                        keyboardType="email-address"
                                        textContentType="emailAddress"
                                        autoCapitalize="none"
                                        value={form.email}
                                        onChangeText={onChange("email")}
                                    />

                                    <PasswordField
                                        placeholder="Пароль"
                                        value={form.password}
                                        onChangeText={onChange("password")}
                                    />

                                    <TouchableOpacity
                                        onPress={() => router.push("/test")}
                                        className="self-end pt-1"
                                    >
                                        <Text className="text-violet-500 dark:text-violet-400 font-semibold">
                                            Забули пароль?
                                        </Text>
                                    </TouchableOpacity>
                                </View>

                                <TouchableOpacity
                                    className={`py-5 rounded-2xl items-center mt-8 ${
                                        isLoading ? "bg-violet-400" : "bg-violet-600"
                                    }`}
                                    onPress={onSubmit}
                                    disabled={isLoading}
                                    style={{
                                        shadowColor: "#7C3AED",
                                        shadowOpacity: 0.5,
                                        shadowRadius: 15,
                                        elevation: 5,
                                    }}
                                >
                                    <Text className="text-white text-xl font-bold">
                                        {isLoading ? "Завантаження..." : "Увійти"}
                                    </Text>
                                </TouchableOpacity>
                            </View>
                        </View>

                        {/* Register Link (Optional addition) */}
                        <TouchableOpacity className="mt-8 self-center">
                            <Text className={`${isDark ? "text-zinc-500" : "text-zinc-400"}`}>
                                Немає акаунту? <Text className="text-violet-500 font-bold">Створити</Text>
                            </Text>
                        </TouchableOpacity>

                    </ScrollView>
                </KeyboardAvoidingView>
            </SafeAreaView>
        </View>
    );
}