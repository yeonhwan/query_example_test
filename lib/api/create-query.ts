import {
  queryOptions,
  useQuery,
  UseQueryOptions,
  type QueryOptions,
} from "@tanstack/react-query";

import { InferParams } from "@/types";

type Fetcher<TData = unknown, TParams = void> = {
  (params?: TParams): Promise<TData>;
  endpoint: string;
};
type InferData<T> = T extends Fetcher<infer D, any> ? D : never;

interface BuildQueryOptions<TData, TError, TFetcher extends Fetcher<any, any>>
  extends Omit<UseQueryOptions<TData, TError>, "queryFn" | "queryKey"> {
  endpoint?: string;
  params?: Parameters<TFetcher>;
  fetcher: TFetcher;
}

export const createQueryHook = <TFetcher extends Fetcher<any, any>>(
  fetcher: TFetcher,
  options?: Omit<
    UseQueryOptions<InferData<TFetcher>, Error>,
    "queryFn" | "queryKey"
  >,
) => {
  return function useCreatedQuery(createdQueryOptions: {
    params?: InferParams<TFetcher>;
    queryOptions?: Omit<
      UseQueryOptions<InferData<TFetcher>, Error>,
      "queryFn" | "queryKey"
    >;
  }) {
    return useQuery(
      buildQueryOptions({
        ...options,
        ...createdQueryOptions.queryOptions,
        fetcher,
        params: createdQueryOptions.params,
      }),
    );
  };
};

export const buildQueryOptions = <
  TFetcher extends Fetcher<TData, any>,
  TData = unknown,
  TError = Error,
>(
  options: BuildQueryOptions<TData, TError, TFetcher>,
) => {
  const endpoint = options.endpoint || options.fetcher.endpoint;
  const queryKey = ["GET", endpoint, options.params] as const;

  const queryFn = options.params
    ? () => options.fetcher(options.params)
    : () => options.fetcher();

  return queryOptions({
    ...options,
    queryKey,
    queryFn,
  });
};
