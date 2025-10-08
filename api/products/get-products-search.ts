import { apiClient } from "@/lib/api/client";

type GetProdcutsSearchParams = {
  q?: string;
};

export const getProductsSearch = async (params: GetProdcutsSearchParams) => {
  return apiClient("products/search", { searchParams: params })
    .json()
    .then((data) => {
      return data.products;
    });
};

getProductsSearch.endpoint = "/products/search";
