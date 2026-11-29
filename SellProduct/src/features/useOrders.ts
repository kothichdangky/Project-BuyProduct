import { useQuery } from "@tanstack/react-query";
import { getOrder } from "../service/apiOrders";

export function useOrders() {
  const { isLoading, data } = useQuery({
    queryKey: ["orders"],
    queryFn: getOrder,
  });
  return { isLoading, data };
}


