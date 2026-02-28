import { createApi } from "@reduxjs/toolkit/query/react";
import { IAuthResponse } from "@/types/auth/IAuthResponse";
import { IRegister } from "@/types/auth/IRegister";
import { createBaseQuery } from "@/utils/createBaseQuery";
import { ILogin } from "@/types/auth/ILogin";
import { IProfileEdit } from "@/types/auth/IProfileEdit";
import { serialize } from "object-to-formdata";
import type { Dispatch } from "@reduxjs/toolkit";
import { loginSuccess } from "@/store/slices/authSlice";

// Універсальний обробник успішної автентифікації/оновлення профілю
const handleAuthSuccess = async (
    queryFulfilled: Promise<{ data: { token: string } }>,
    dispatch: Dispatch
) => {
    try {
        const { data } = await queryFulfilled;
        if (data?.token) {
            dispatch(loginSuccess(data.token));
        }
    } catch (error) {
        console.error('Auth action error:', error);
    }
};

export const authService = createApi({
    reducerPath: 'api/auth',
    baseQuery: createBaseQuery('Auth'),
    endpoints: (builder) => ({
        // Вхід у систему
        login: builder.mutation<IAuthResponse, ILogin>({
            query: (credentials) => ({
                url: 'login',
                method: 'POST',
                body: credentials
            }),
            onQueryStarted: async (_arg, { dispatch, queryFulfilled }) =>
                handleAuthSuccess(queryFulfilled, dispatch)
        }),

        // Реєстрація нового користувача
        register: builder.mutation<IAuthResponse, IRegister>({
            query: (credentials) => {
                const formData = serialize(credentials);
                return {
                    url: 'register',
                    method: 'POST',
                    body: formData
                };
            },
            onQueryStarted: async (_arg, { dispatch, queryFulfilled }) =>
                handleAuthSuccess(queryFulfilled, dispatch)
        }),

        // Редагування профілю (використовує PUT та FormData для завантаження фото)
        editProfile: builder.mutation<IAuthResponse, IProfileEdit>({
            query: (data) => {
                const formData = serialize(data);
                return {
                    url: 'edit-profile',
                    method: 'PUT',
                    body: formData
                };
            },
            onQueryStarted: async (_arg, { dispatch, queryFulfilled }) =>
                handleAuthSuccess(queryFulfilled, dispatch)
        })
    })
});

export const {
    useLoginMutation,
    useRegisterMutation,
    useEditProfileMutation
} = authService;