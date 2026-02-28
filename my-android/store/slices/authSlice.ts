import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { jwtDecode } from "jwt-decode";
import { IUserIdentity } from "@/types/auth/IUserIdentity";
import storage from "@/store/sorages/tokenStorage";

interface AuthState {
    user: IUserIdentity | null;
}

/**
 * Функція для видобутку даних користувача з JWT токена.
 * Враховує стандартні Claims та кастомні поля (image, roles).
 */
const getUserFromToken = (token: string): IUserIdentity | null => {
    try {
        const decoded: any = jwtDecode(token);
        return {
            name:
                decoded["name"] ??
                decoded["http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name"] ??
                "",
            email:
                decoded["email"] ??
                decoded[
                    "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress"
                    ] ??
                "",
            image: decoded["image"] ?? "",
            token,
            role: decoded["roles"] ?? null,
        };
    } catch (e) {
        console.error("Invalid token", e);
        return null;
    }
};

const initialState: AuthState = {
    user: null,
};

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        /**
         * Обробка успішного входу або оновлення токена.
         * Зберігає токен у постійне сховище та оновлює стейт.
         */
        loginSuccess: (state, action: PayloadAction<string | null>) => {
            const token = action.payload;
            if (token) {
                // Зберігаємо токен для подальших сесій
                storage.setItem("token", token);
                state.user = getUserFromToken(token);
            } else {
                state.user = null;
            }
        },
        /**
         * Повний вихід з системи: очищення стейту та видалення токена.
         */
        logout: (state) => {
            state.user = null;
            storage.removeItem("token");
        },
    },
});

export const { loginSuccess, logout } = authSlice.actions;
export default authSlice.reducer;