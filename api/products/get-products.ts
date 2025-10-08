import { apiClient } from "@/lib/api/client";

type GetProdcutsParams = {
  limit?: number;
};

export const getProducts = async (params: GetProdcutsParams) => {
  return apiClient("products", { searchParams: params })
    .json()
    .then((data) => {
      return data.products;
    });
};

getProducts.endpoint = "/products";
