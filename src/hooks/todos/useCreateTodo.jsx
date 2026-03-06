import { useMutation, useQueryClient } from "@tanstack/react-query";
import { BASE_API_URL } from "../../constants";

export function useCreateTodo(data) {
    const queryClient = useQueryClient()

    const { mutate, status } = useMutation({
        mutationFn: async (newTodo) => {
            try {
                const response = await fetch(BASE_API_URL, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(newTodo),
                });

                if (!response.ok) throw new Error("Failed to add todo");

                return response.json()
            } catch (error) {
                console.log("error", error);
            }
        },

        onSuccess: () => {
            queryClient.invalidateQueries(["todos"])
        }
    });


    return { mutate, status }
}