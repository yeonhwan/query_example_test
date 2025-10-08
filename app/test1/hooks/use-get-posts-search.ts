import { createQueryHook } from "@/lib/api/create-query";
import { getProductsSearch } from "@/api/products/get-products-search";

export const useGetPostsSearch = createQueryHook(getProductsSearch);
