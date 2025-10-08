import { apiClient } from "@/lib/api/client";

export type PostAddNewProductBody = {
  title: string;
};

export const postAddNewProduct = async (body: PostAddNewProductBody) => {
  return apiClient
    .post("products/add", { json: body })
    .json()
    .then((data) => {
      return data;
    });
};

postAddNewProduct.endpoint = "/products/add";
