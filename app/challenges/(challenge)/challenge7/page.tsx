import SubHeading from "@/components/subHeading";
import SyntaxPage from "@/components/syntax";
import { GetFileData } from "@/utils/getFileData";
import dynamic from "next/dynamic";

const challenge7Page = () => {
  const fileData = GetFileData(
    "/components/challenges/challenge7/searchParamsPage.tsx"
  );
  const SearchParamsPage = dynamic(
    () => import("@/components/challenges/challenge7/searchParamsPage"),
    { loading: () => <p>Loading....</p> }
  );
  return (
    <div className="flex flex-col gap-5">
      <h1 className="text-xl font-medium">Search Params Page</h1>
      <div>
        <SubHeading>Output</SubHeading>
        <SearchParamsPage />
      </div>
      <SyntaxPage
        fileData={fileData}
        syntaxTitle={"/components/challenges/challenge7/searchParamsPage.tsx"}
        isCopyData
      />
    </div>
  );
};

export default challenge7Page;
