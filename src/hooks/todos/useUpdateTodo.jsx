import { useMutation, useQueryClient } from "@tanstack/react-query";
import { BASE_API_URL } from "../../constants";

export function useUpdateTodo() {
    const queryClient = useQueryClient()
    const { mutate, status } = useMutation({
        mutationFn: async (id) => {
            const response = await fetch(`${BASE_API_URL}/${id}`, { method: "PUT" });

            if (!response.ok) throw new Error("Failed to update todo.")

            return response.json();
        },

        onSuccess: () => {
            queryClient.invalidateQueries(["todos"])
        }
    });

    return { mutate, status }
}