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
import { IMAGE_URL } from "@/constants/Urls";
import { ImagePickerButton } from "@/components/form/ImagePickerButton";
import { InputField } from "@/components/form/InputField";
import { useEditProfileMutation } from "@/services/authService";
import { useForm } from "@/hooks/useForm";
import { router } from "expo-router";
import { IProfileEdit } from "@/types/auth/IProfileEdit";
import { useAppSelector } from "@/store";

export default function EditProfileScreen() {
    const scheme = useColorScheme();
    const isDark = scheme === "dark";
    const { user } = useAppSelector(state => state.auth);

    // Ініціалізація форми з перевіркою на null
    const { form, setForm, onChange } = useForm<IProfileEdit>({
        firstName: user?.name.split(" ")[0] ?? "",
        lastName: user?.name.split(" ")[1] ?? "",
        email: user?.email ?? "",
    });

    const [edit, { isLoading }] = useEditProfileMutation();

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
        try {
            await edit(form).unwrap();
            router.replace("/chat/home");
        } catch (e) {
            console.log("Edit profile error:", e);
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
                        backgroundColor: "rgba(124, 58, 237, 0.15)",
                        top: -50,
                        right: -50,
                    }}
                />
                <View
                    style={{
                        position: "absolute",
                        width: 200,
                        height: 200,
                        borderRadius: 100,
                        backgroundColor: "rgba(139, 92, 246, 0.1)",
                        bottom: -50,
                        left: -50,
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
                            paddingHorizontal: 20,
                            paddingBottom: 40,
                        }}
                    >
                        {/* Header */}
                        <View className="items-center mt-4 mb-8">
                            <Text className={`text-4xl font-black tracking-tighter text-center ${isDark ? "text-white" : "text-zinc-900"}`}>
                                Профіль
                            </Text>
                            <View className="h-[3px] w-14 bg-violet-500 my-5 rounded-full" />
                            <Text className={`text-center text-lg leading-6 font-medium px-4 ${isDark ? "text-zinc-400" : "text-zinc-500"}`}>
                                Оновіть свої особисті дані
                            </Text>
                        </View>

                        {/* Glow Form Card */}
                        <View
                            className="p-[1px] rounded-3xl overflow-hidden"
                            style={{ backgroundColor: isDark ? "#312E81" : "#C4B5FD" }}
                        >
                            <View
                                className={`p-6 rounded-[23px] ${isDark ? "bg-[#11111A]" : "bg-white"}`}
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
                                        imageUri={
                                            form.imageFile?.uri
                                                ? form.imageFile.uri
                                                : user?.image
                                                    ? `${IMAGE_URL}400_${user.image}`
                                                    : null
                                        }
                                        onPress={pickImage}
                                    />
                                    <Text className="text-violet-500 dark:text-violet-400 mt-3 font-semibold">
                                        Змінити аватар
                                    </Text>
                                </View>

                                {/* Name Fields */}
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

                                {/* Email Field */}
                                <View className="gap-y-4">
                                    <InputField
                                        placeholder="Електронна пошта"
                                        keyboardType="email-address"
                                        autoCapitalize="none"
                                        value={form.email}
                                        onChangeText={onChange("email")}
                                    />
                                </View>

                                {/* Action Buttons */}
                                <TouchableOpacity
                                    className={`py-5 rounded-2xl items-center mt-10 active:opacity-90 ${isLoading ? "bg-violet-400" : "bg-violet-600"}`}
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
                                        {isLoading ? "Збереження..." : "Зберегти зміни"}
                                    </Text>
                                </TouchableOpacity>

                                <TouchableOpacity
                                    onPress={() => router.back()}
                                    className="mt-6 self-center"
                                >
                                    <Text className={isDark ? "text-zinc-500" : "text-zinc-400"}>
                                        Скасувати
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