import { ProductCard } from "./product-card";
import { useContext } from "react";
import { TestPageQueryContext } from "../page-query-provider";

export const ProductCardList = () => {
  const {
    queries: { posts },
  } = useContext(TestPageQueryContext);

  if (posts.isLoading) {
    return <h1>LOADING</h1>;
  }

  if (!posts.data) {
    return <h1>NO DATA</h1>;
  }

  return (
    <div className="flex flex-col gap-4">
      {posts.data.map((data) => (
        <ProductCard key={data.id} {...data} />
      ))}
    </div>
  );
};
