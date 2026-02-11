import { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, Keyboard, Platform } from "react-native";
import { router, usePathname } from "expo-router";
import { AuthTab } from "@/components/auth/AuthTab";

export function AuthTabs() {
    const pathname = usePathname();
    const [isKeyboardVisible, setKeyboardVisible] = useState(false);

    useEffect(() => {
        const showEvent = Platform.OS === "ios" ? "keyboardWillShow" : "keyboardDidShow";
        const hideEvent = Platform.OS === "ios" ? "keyboardWillHide" : "keyboardDidHide";

        const showSubscription = Keyboard.addListener(showEvent, () => setKeyboardVisible(true));
        const hideSubscription = Keyboard.addListener(hideEvent, () => setKeyboardVisible(false));

        return () => {
            showSubscription.remove();
            hideSubscription.remove();
        };
    }, []);

    if (isKeyboardVisible) return null;

    return (
        <View className="px-4 pb-6">
            {/* Tab Container */}
            <View
                className="flex-row rounded-3xl p-1"
                style={{
                    backgroundColor: "rgba(124, 58, 237, 0.1)", // світло-фіолетовий glow фон
                }}
            >
                <AuthTab
                    label="Вхід"
                    emoji="🔐"
                    active={pathname === "/login"}
                    onPress={() => router.replace("/login")}
                    activeStyle={{
                        backgroundColor: "#7C3AED",
                        color: "#fff",
                        shadowColor: "#7C3AED",
                        shadowOpacity: 0.5,
                        shadowRadius: 12,
                        elevation: 5,
                    }}
                    inactiveStyle={{
                        backgroundColor: "transparent",
                        color: "#7C3AED",
                    }}
                />
                <AuthTab
                    label="Реєстрація"
                    emoji="✨"
                    active={pathname === "/register"}
                    onPress={() => router.replace("/register")}
                    activeStyle={{
                        backgroundColor: "#7C3AED",
                        color: "#fff",
                        shadowColor: "#7C3AED",
                        shadowOpacity: 0.5,
                        shadowRadius: 12,
                        elevation: 5,
                    }}
                    inactiveStyle={{
                        backgroundColor: "transparent",
                        color: "#7C3AED",
                    }}
                />
            </View>

            {/* Home Button */}
            <TouchableOpacity
                onPress={() => router.replace("/")}
                className="mt-3 items-center"
            >
                <Text
                    className="font-semibold"
                    style={{
                        color: "#7C3AED", // фіолетовий tech-style
                    }}
                >
                    🏠 На головну
                </Text>
            </TouchableOpacity>
        </View>
    );
}
