import { useQuery } from "@tanstack/react-query";
import { getProducts } from "../service/apiProducts";

export function useProducts() {
  const { isLoading, data } = useQuery({
    queryKey: ["products"],
    queryFn: getProducts,
  });

  return { isLoading, data };
}


