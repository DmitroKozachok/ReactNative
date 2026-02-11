import React from "react";
import {
    View,
    Text,
    StatusBar,
    TouchableOpacity,
    KeyboardAvoidingView,
    Platform,
    useColorScheme,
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

            <SafeAreaView className="flex-1 px-6">
                <KeyboardAvoidingView
                    style={{ flex: 1 }}
                    behavior={Platform.OS === "ios" ? "padding" : "height"}
                >
                    <View className="flex-1 justify-center">

                        {/* Header */}
                        <View className="mb-14">
                            <Text
                                className={`text-5xl font-black tracking-tight text-center ${
                                    isDark ? "text-white" : "text-zinc-900"
                                }`}
                            >
                                Вхід
                            </Text>

                            <Text
                                className={`mt-3 text-base text-center ${
                                    isDark ? "text-zinc-400" : "text-zinc-500"
                                }`}
                            >
                                Увійдіть у свій акаунт
                            </Text>
                        </View>

                        {/* Glow / Card */}
                        <View
                            className="p-[1px] rounded-3xl"
                            style={{
                                backgroundColor: "#7C3AED",
                            }}
                        >
                            <View
                                className={`p-6 rounded-3xl ${
                                    isDark ? "bg-[#11111A]" : "bg-white"
                                }`}
                                style={{
                                    shadowColor: "#7C3AED",
                                    shadowOpacity: 0.4,
                                    shadowRadius: 20,
                                    elevation: 8,
                                }}
                            >
                                <View className="gap-y-5">
                                    <InputField
                                        placeholder="Email"
                                        keyboardType="email-address"
                                        autoCapitalize="none"
                                        value={form.email}
                                        onChangeText={onChange("email")}
                                    />

                                    <PasswordField
                                        placeholder="Пароль"
                                        value={form.password}
                                        onChangeText={onChange("password")}
                                    />
                                </View>

                                <TouchableOpacity
                                    onPress={() => router.push("/test")}
                                    className="self-end mt-3"
                                >
                                    <Text className="text-violet-500 font-medium">
                                        Забули пароль?
                                    </Text>
                                </TouchableOpacity>

                                <TouchableOpacity
                                    className="bg-violet-600 py-4 rounded-2xl items-center mt-6 active:opacity-90"
                                    onPress={onSubmit}
                                    disabled={isLoading}
                                    style={{
                                        shadowColor: "#7C3AED",
                                        shadowOpacity: 0.6,
                                        shadowRadius: 15,
                                        elevation: 6,
                                    }}
                                >
                                    <Text className="text-white text-lg font-semibold">
                                        {isLoading ? "Завантаження..." : "Увійти"}
                                    </Text>
                                </TouchableOpacity>
                            </View>
                        </View>

                    </View>
                </KeyboardAvoidingView>
            </SafeAreaView>
        </View>
    );
}
