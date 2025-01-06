import Practice from "@/components/day1/practice";
import SubHeading from "@/components/subHeading";
import SyntaxPage from "@/components/syntax";
import { GetFileData } from "@/utils/getFileData";

const Day1Page = () => {
  const fileData = GetFileData("/components/day1/practice.tsx");
  return (
    <div className="flex gap-5 flex-col">
      <SyntaxPage
        fileData={fileData}
        syntaxTitle="/components/day1/practice.tsx"
        isCopyData
      />
      <div>
        <SubHeading>Output</SubHeading>
        <Practice />
      </div>
    </div>
  );
};

export default Day1Page;
