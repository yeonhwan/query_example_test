import {
  postAddNewProduct,
  PostAddNewProductBody,
} from "@/api/products/post-add-new-product";
import { useMutation, UseMutationOptions } from "@tanstack/react-query";

export const usePostAddNewProduct = (
  options?: Omit<UseMutationOptions, "mutationFn" | "mutationKey">,
) => {
  return useMutation({
    mutationFn: (body: PostAddNewProductBody) => postAddNewProduct(body),
    mutationKey: ["POST", postAddNewProduct.endpoint],
    ...options,
  });
};
