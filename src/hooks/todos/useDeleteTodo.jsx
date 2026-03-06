import { useMutation, useQueryClient } from "@tanstack/react-query";
import { BASE_API_URL } from "../../constants";

export function useDeleteTodo() {
    const queryClient = useQueryClient();

    const { mutate, status } = useMutation({
        mutationFn: async (id) => {
            try {
                const response = await fetch(`${BASE_API_URL}/${id}`, { method: "DELETE" });
                if (!response.ok) throw new Error("Failed to delete todo");

                return response.json();
            } catch (error) {
                console.log('error', error);
            }
        },
        onSuccess: () => {
            queryClient.invalidateQueries(["todos"])
        }
    });

    return { mutate, status };
}