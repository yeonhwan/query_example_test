import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import { SearchIcon } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

export const ProductSearchBar = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [searchValue, setSearchValue] = useState(
    searchParams.get("search") || "",
  );

  const onSubmit = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("q", searchValue);
    router.push(`?${params.toString()}`);
  };

  return (
    <InputGroup>
      <InputGroupInput
        placeholder="Search..."
        value={searchValue}
        onChange={(e) => setSearchValue(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && onSubmit()}
      />
      <InputGroupAddon>
        <SearchIcon />
      </InputGroupAddon>
      <InputGroupAddon align="inline-end">
        <InputGroupButton onClick={onSubmit}>Search</InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  );
};
