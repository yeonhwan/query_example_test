export type InferParams<T> = T extends (params: infer P) => any ? P : never;

export type QueryState<T = unknown> = {
  data: T;
  isLoading: boolean;
};

// Mutation 타입 헬퍼
export type MutationState<T = unknown> = {
  data: T;
  isLoading: boolean;
  mutate: (args: any) => unknown;
};

export interface BasePageQueryContext {
  queries: Record<string, QueryState>;
  mutations: Record<string, MutationState>;
  params: Record<string, unknown>;
}
