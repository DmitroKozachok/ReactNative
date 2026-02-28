import { FC, useEffect, useMemo, useState } from "react";
import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    Modal,
    ActivityIndicator,
    useColorScheme,
} from "react-native";

import { InputField } from "@/components/form/InputField";
import { useForm } from "@/hooks/useForm";
import { useEditChatMutation, useGetUsersQuery } from "@/services/chatService";
import { IChatEdit } from "@/types/chat/IChatEdit";

interface Props {
    chatId: number;
    visible: boolean;
    onClose: () => void;
}

const EditChatModal: FC<Props> = ({ chatId, visible, onClose }) => {
    const scheme = useColorScheme();
    const isDark = scheme === "dark";

    const [editChat, { isLoading }] = useEditChatMutation();

    const [search, setSearch] = useState("");
    const [debouncedSearch, setDebouncedSearch] = useState("");
    const [addIds, setAddIds] = useState<number[]>([]);
    const [removeIds, setRemoveIds] = useState<number[]>([]);

    const editForm = useForm<IChatEdit>({
        id: chatId,
        name: "",
        addUserIds: [],
        removeUserIds: [],
    });

    // Оновлюємо ID в формі при зміні chatId
    useEffect(() => {
        editForm.setForm(f => ({ ...f, id: chatId }));
    }, [chatId]);

    // Дебаунс для пошуку
    useEffect(() => {
        const t = setTimeout(() => setDebouncedSearch(search), 300);
        return () => clearTimeout(t);
    }, [search]);

    // Поточні учасники
    const { data: members, isFetching: membersLoading } = useGetUsersQuery(
        { chatId },
        { skip: !visible }
    );

    // Пошук нових користувачів
    const { data: searchUsers, isFetching: searchLoading } = useGetUsersQuery(
        { query: debouncedSearch },
        { skip: !visible || debouncedSearch.length < 2 }
    );

    // Фільтруємо пошук, щоб не показувати тих, хто вже в чаті
    const filteredSearch = useMemo(() => {
        if (!searchUsers) return [];
        const memberIds = new Set(members?.map(m => m.id));
        return searchUsers.filter(u => !memberIds.has(u.id));
    }, [searchUsers, members]);

    const toggle = (id: number, list: number[], set: (v: number[]) => void) => {
        set(list.includes(id) ? list.filter(x => x !== id) : [...list, id]);
    };

    const save = async () => {
        await editChat({
            id: chatId,
            name: editForm.form.name?.trim() || undefined,
            addUserIds: addIds,
            removeUserIds: removeIds,
        });
        close();
    };

    const close = () => {
        setSearch("");
        setAddIds([]);
        setRemoveIds([]);
        onClose();
    };

    return (
        <Modal visible={visible} transparent animationType="fade">
            <View className="flex-1 bg-black/50 items-center justify-center">
                <View className={`${isDark ? "bg-[#1A0133]" : "bg-[#F5F3FF]"} w-[92%] max-h-[85%] rounded-xl`}>

                    <ScrollView className="p-4">
                        <Text className={`${isDark ? "text-purple-300" : "text-purple-700"} text-lg font-semibold mb-3`}>
                            Редагувати чат
                        </Text>

                        <InputField
                            placeholder="Нова назва чату"
                            value={editForm.form.name ?? ""}
                            onChangeText={editForm.onChange("name")}
                        />

                        <Text className={`${isDark ? "text-purple-300" : "text-purple-700"} mt-4 mb-2 font-semibold`}>
                            Поточні учасники:
                        </Text>

                        {membersLoading && <ActivityIndicator color="#A855F7" />}

                        {members?.map(u => (
                            <View
                                key={u.id}
                                className={`flex-row justify-between items-center p-2 rounded-lg mb-1 ${isDark ? "bg-[#3B0A78]" : "bg-[#DDD6FE]"}`}
                            >
                                <Text className={isDark ? "text-purple-100" : "text-purple-900"}>{u.name}</Text>
                                <TouchableOpacity onPress={() => toggle(u.id, removeIds, setRemoveIds)}>
                                    <Text className={`font-semibold ${removeIds.includes(u.id) ? "text-red-500" : "text-purple-500"}`}>
                                        {removeIds.includes(u.id) ? "Видалено" : "Видалити"}
                                    </Text>
                                </TouchableOpacity>
                            </View>
                        ))}

                        <Text className={`${isDark ? "text-purple-300" : "text-purple-700"} mt-4 mb-2 font-semibold`}>
                            Додати учасників:
                        </Text>

                        <InputField
                            additionalClass="mb-3"
                            placeholder="Пошук (мін. 2 символи)..."
                            value={search}
                            onChangeText={setSearch}
                        />

                        {searchLoading && <ActivityIndicator color="#A855F7" />}

                        {filteredSearch.map(u => (
                            <TouchableOpacity
                                key={u.id}
                                onPress={() => toggle(u.id, addIds, setAddIds)}
                                className={`flex-row justify-between items-center p-2 rounded-lg mb-1 ${isDark ? "bg-[#3B0A78]" : "bg-[#DDD6FE]"}`}
                            >
                                <Text className={isDark ? "text-purple-100" : "text-purple-900"}>{u.name}</Text>
                                <Text className={`font-semibold ${addIds.includes(u.id) ? "text-purple-500" : isDark ? "text-purple-400/50" : "text-purple-400"}`}>
                                    {addIds.includes(u.id) ? "Додано" : "Додати"}
                                </Text>
                            </TouchableOpacity>
                        ))}

                        <View className="h-6" />
                    </ScrollView>

                    <View className={`flex-row justify-end gap-4 p-4 border-t ${isDark ? "border-purple-800" : "border-purple-200"}`}>
                        <TouchableOpacity onPress={close}>
                            <Text className={isDark ? "text-purple-300" : "text-purple-700"}>Скасувати</Text>
                        </TouchableOpacity>

                        <TouchableOpacity onPress={save} disabled={isLoading}>
                            <Text className="text-purple-500 font-bold">
                                {isLoading ? "Збереження..." : "Зберегти"}
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Modal>
    );
};

export default EditChatModal;