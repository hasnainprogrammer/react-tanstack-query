import { useQuery } from "@tanstack/react-query";
import { BASE_API_URL } from "../../constants";

export function useTodos() {
    const { data, error, isLoading } = useQuery({
        queryKey: ["todos"],
        queryFn: async () => {
            try {
                const response = await fetch(BASE_API_URL);
                if (!response.ok) throw new Error("Failed to fetch todos");

                return response.json();
            } catch (error) {
                console.log("error", error);
            }
        },
    });

    return { data, error, isLoading };
}
