import { BasePageQueryContext, QueryState } from "@/types";
import { createContext } from "react";
import { useGetPosts } from "./hooks/use-get-posts";
import { useSearchParams } from "next/navigation";
import { useGetPostsSearch } from "./hooks/use-get-posts-search";
import { usePostAddNewProduct } from "./hooks/use-post-add-new-product";

interface TestPageQuery extends BasePageQueryContext {
  queries: {
    posts: QueryState<unknown>;
  };
}

export const TestPageQueryContext = createContext<TestPageQuery>({
  queries: {},
  mutations: {},
  params: {},
} as TestPageQuery); // as로 타입 단언

export const TestPageQueryProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const searchParams = useSearchParams();
  const query = searchParams.get("q");

  const { data: postData, isLoading: postLoading } = useGetPosts({
    queryOptions: {
      enabled: !query,
    },
  });

  const { data: postSearchData, isLoading: postSearchLoading } =
    useGetPostsSearch({
      params: {
        q: query || "",
      },
      queryOptions: {
        enabled: !!query,
      },
    });

  const {
    mutate: addNewProduct,
    data: newProduct,
    isPending: isPendingNewProduct,
  } = usePostAddNewProduct();

  return (
    <TestPageQueryContext
      value={{
        queries: {
          posts: {
            data: postSearchData || postData,
            isLoading: postLoading || postSearchLoading,
          },
        },
        mutations: {
          posts: {
            mutate: (body, options) => addNewProduct(body, options),
            data: newProduct,
            isLoading: isPendingNewProduct,
          },
        },
        params: { q: query },
      }}
    >
      {children}
    </TestPageQueryContext>
  );
};
