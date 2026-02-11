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
        const permissionResult =
            await ImagePicker.requestMediaLibraryPermissionsAsync();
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
            console.log("Паролі не співпадають");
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
                        left: -50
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
                        right: -30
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
                        left: -50
                    }}
                />
            </View>

            <KeyboardAvoidingView
                style={{ flex: 1 }}
                behavior={Platform.OS === "ios" ? "padding" : "height"}
            >
                <ScrollView
                    showsVerticalScrollIndicator={false}
                    keyboardShouldPersistTaps="handled"
                    contentContainerStyle={{ paddingBottom: 20 }}
                >
                    {/* Header */}
                    <View className="items-center mt-6 mb-10">
                        <Text
                            className={`text-5xl font-black tracking-tight ${
                                isDark ? "text-white" : "text-zinc-900"
                            }`}
                        >
                            Реєстрація
                        </Text>
                        <Text
                            className={`mt-2 text-base text-center ${
                                isDark ? "text-zinc-400" : "text-zinc-500"
                            } px-4`}
                        >
                            Створіть свій профіль, щоб почати використовувати додаток
                        </Text>
                    </View>

                    {/* Glow Form Container */}
                    <View
                        className="p-[1px] rounded-3xl mx-4"
                        style={{ backgroundColor: "#7C3AED" }}
                    >
                        <View
                            className={`p-6 rounded-3xl ${
                                isDark ? "bg-[#11111A]" : "bg-white"
                            }`}
                            style={{
                                shadowColor: "#7C3AED",
                                shadowOpacity: 0.3,
                                shadowRadius: 20,
                                elevation: 8,
                            }}
                        >
                            {/* Image Picker */}
                            <View className="items-center mb-6">
                                <ImagePickerButton
                                    imageUri={form.imageFile?.uri ?? null}
                                    onPress={pickImage}
                                />
                                <Text
                                    className={`mt-2 ${
                                        isDark ? "text-zinc-500" : "text-zinc-400"
                                    }`}
                                >
                                    Натисніть, щоб обрати фото
                                </Text>
                            </View>

                            {/* Name Fields */}
                            <View className="flex-row gap-4 mb-4">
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

                            {/* Email & Password */}
                            <View className="gap-y-4">
                                <InputField
                                    placeholder="Пошта"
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
                                    placeholder="Підтвердьте пароль"
                                    value={confirmPassword}
                                    onChangeText={setConfirmPassword}
                                />
                            </View>

                            {/* Submit Button */}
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
                                    {isLoading ? "Створення..." : "Створити профіль"}
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </View>
    );
}
