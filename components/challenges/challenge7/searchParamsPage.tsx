"use client";
import SyntaxPage from "@/components/syntax";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

const SearchParamsPage = () => {
  const searchParams = useSearchParams();
  const [paramsState, setParamsState] = useState<any>({});

  useEffect(() => {
    const paramsObject: { [key: string]: string } = {};
    Array.from(searchParams.entries()).forEach(
      ([key, value]: [string, string]) => {
        paramsObject[key] = value;
      }
    );
    setParamsState(paramsObject);
  }, [searchParams]);

  return (
    <div>
      {!!Object.keys(paramsState)?.length ? null : (
        <p>Modify query params to render parms in component</p>
      )}
      <SyntaxPage fileData={JSON.stringify(paramsState, null, 2)} />
    </div>
  );
};

export default SearchParamsPage;
