import { createQueryHook } from "@/lib/api/create-query";
import { getProducts } from "@/api/products/get-products";

export const useGetPosts = createQueryHook(getProducts);
