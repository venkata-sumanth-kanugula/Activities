import fs from "fs";
import path from "path";
import SubHeading from "@/components/subHeading";
import SyntaxPage from "@/components/syntax";
import Practice from "@/components/day1/practice";

const Day1Page = () => {
  const filePath = path.join(
    process.cwd(),
    "components",
    "day1",
    "practice.tsx"
  );
  const fileData = fs.readFileSync(filePath, "utf-8");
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
