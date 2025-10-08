"use client";
import { TestPageQueryProvider } from "./page-query-provider";
import { ProductAddDialog } from "./product-add-dialog";
import { ProductCardList } from "./product-card-list";
import { ProductSearchBar } from "./product-search-bar";

export default function Test1() {
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <TestPageQueryProvider>
        <ProductAddDialog />
        <ProductSearchBar />
        <ProductCardList />
      </TestPageQueryProvider>
    </div>
  );
}
