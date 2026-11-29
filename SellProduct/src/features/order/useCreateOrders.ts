import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createNewOrder } from "../../service/apiOrders";

export function useCreateOrders() {
  const queryClient = useQueryClient();

  const { mutate: createOrder, isPending: isCreating } = useMutation({
    mutationFn: createNewOrder,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["orders"] });
    },
    onError: (err) => console.log(err.message),
  });
  return { createOrder, isCreating };
}
