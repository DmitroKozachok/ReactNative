import React, { useState } from "react";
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
import * as ImagePicker from "expo-image-picker";

import { ImagePickerButton } from "@/components/form/ImagePickerButton";
import { InputField } from "@/components/form/InputField";
import { PasswordField } from "@/components/form/PasswordField";
import { useRegisterMutation } from "@/services/authService";
import { IRegister } from "@/types/auth/IRegister";
import { useForm } from "@/hooks/useForm";
import { router } from "expo-router";

export default function RegisterScreen() {
    const scheme = useColorScheme();
    const isDark = scheme === "dark";

    const { form, setForm, onChange } = useForm<IRegister>({
        firstName: "",
        lastName: "",
        email: "",
        password: "",
    });

    const [confirmPassword, setConfirmPassword] = useState("");
    const [register, { isLoading }] = useRegisterMutation();

    const pickImage = async () => {
        const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (!permissionResult.granted) {
            alert("Доступ до галереї потрібен для вибору фото.");
            return;
        }

        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [1, 1],
            quality: 1,
        });

        if (!result.canceled) {
            setForm((prev) => ({
                ...prev,
                imageFile: {
                    uri: result.assets[0].uri,
                    name: "avatar.jpg",
                    type: "image/jpeg",
                },
            }));
        }
    };

    const onSubmit = async () => {
        if (form.password !== confirmPassword) {
            alert("Паролі не співпадають");
            return;
        }

        try {
            await register(form).unwrap();
            router.replace("/chat/home");
        } catch (e) {
            console.log("Register error:", e);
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
                        width: 200,
                        height: 200,
                        borderRadius: 100,
                        backgroundColor: "rgba(124, 58, 237, 0.25)",
                        top: -50,
                        left: -50,
                    }}
                />
                <View
                    style={{
                        position: "absolute",
                        width: 250,
                        height: 250,
                        borderRadius: 125,
                        backgroundColor: "rgba(139, 92, 246, 0.15)",
                        bottom: -100,
                        right: -50,
                    }}
                />
            </View>

            <SafeAreaView className="flex-1">
                <KeyboardAvoidingView
                    style={{ flex: 1 }}
                    behavior={Platform.OS === "ios" ? "padding" : "height"}
                    keyboardVerticalOffset={Platform.OS === "ios" ? 40 : 0}
                >
                    <ScrollView
                        showsVerticalScrollIndicator={false}
                        keyboardShouldPersistTaps="handled"
                        contentContainerStyle={{
                            flexGrow: 1,
                            paddingHorizontal: 20,
                            paddingBottom: 40,
                        }}
                    >
                        {/* Header */}
                        <View className="items-center mt-4 mb-8">
                            <Text
                                className={`text-5xl font-black tracking-tighter text-center ${
                                    isDark ? "text-white" : "text-zinc-900"
                                }`}
                            >
                                Реєстрація
                            </Text>
                            <View className="h-[3px] w-14 bg-violet-500 my-5 rounded-full" />
                            <Text
                                className={`text-center text-lg leading-6 font-medium px-4 ${
                                    isDark ? "text-zinc-400" : "text-zinc-500"
                                }`}
                            >
                                Створіть свій профіль, щоб почати використовувати додаток
                            </Text>
                        </View>

                        {/* Glow Form Container */}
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
                                {/* Image Picker Section */}
                                <View className="items-center mb-8">
                                    <ImagePickerButton
                                        imageUri={form.imageFile?.uri ?? null}
                                        onPress={pickImage}
                                    />
                                    <Text className="text-violet-500 dark:text-violet-400 mt-3 font-semibold">
                                        Змінити фото
                                    </Text>
                                </View>

                                {/* Name Fields Row */}
                                <View className="flex-row gap-x-3 mb-4">
                                    <View className="flex-1">
                                        <InputField
                                            placeholder="Ім'я"
                                            value={form.firstName}
                                            onChangeText={onChange("firstName")}
                                        />
                                    </View>
                                    <View className="flex-1">
                                        <InputField
                                            placeholder="Прізвище"
                                            value={form.lastName}
                                            onChangeText={onChange("lastName")}
                                        />
                                    </View>
                                </View>

                                {/* Credentials Section */}
                                <View className="gap-y-4">
                                    <InputField
                                        placeholder="Електронна пошта"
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

                                    <PasswordField
                                        placeholder="Підтвердження пароля"
                                        value={confirmPassword}
                                        onChangeText={setConfirmPassword}
                                    />
                                </View>

                                {/* Submit Button */}
                                <TouchableOpacity
                                    className={`py-5 rounded-2xl items-center mt-10 active:opacity-90 ${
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
                                    <Text className="text-white text-xl font-bold tracking-tight">
                                        {isLoading ? "Створення..." : "Створити профіль"}
                                    </Text>
                                </TouchableOpacity>

                                {/* Back to Login */}
                                <TouchableOpacity
                                    onPress={() => router.back()}
                                    className="mt-6 self-center"
                                >
                                    <Text className={isDark ? "text-zinc-500" : "text-zinc-400"}>
                                        Вже є акаунт? <Text className="text-violet-500 font-bold">Увійти</Text>
                                    </Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </ScrollView>
                </KeyboardAvoidingView>
            </SafeAreaView>
        </View>
    );
}