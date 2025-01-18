import ClientPage from "@/components/challenges/day5/clientPage";
import SubHeading from "@/components/subHeading";
import SyntaxPage from "@/components/syntax";
import { GetFileData } from "@/utils/getFileData";

export default function Day5ClientPage() {
  const fileData = GetFileData("/components/challenges/day5/clientPage.tsx");
  return (
    <div className="flex gap-5 flex-col">
      <SubHeading>Output</SubHeading>
      <ClientPage />
      <SyntaxPage
        fileData={fileData}
        syntaxTitle="/components/challenges/day5/clientPage.tsx"
        isCopyData
      />
    </div>
  );
}
