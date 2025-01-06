import SubHeading from "@/components/subHeading";
import SyntaxPage from "@/components/syntax";
import { GetFileData } from "@/utils/getFileData";
import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/24/outline";

const Day2Page = () => {
  const pageFileData = GetFileData("/app/challenges/(challenge)/day2/page.tsx");
  const layoutFileData = GetFileData(
    "/app/challenges/(challenge)/day2/layout.tsx"
  );
  return (
    <div className="flex gap-5 flex-col my-2">
      <SyntaxPage
        fileData={layoutFileData}
        syntaxTitle="/app/challenges/(challenge)/day2/layout.tsx"
        isCopyData
      />
      <SyntaxPage
        fileData={pageFileData}
        syntaxTitle="/app/challenges/(challenge)/day2/page.tsx"
        isCopyData
      />
      <div className="flex flex-col items-start">
        <SubHeading>Output</SubHeading>
        <h1 className="mb-2">Parent Page</h1>
        <Link
          href={"/challenges/day2/child"}
          className="bg-blue-400  p-2 rounded flex items-center justify-center gap-2"
        >
          <p>Navigate to child page</p>
          <ArrowRightIcon className="size-5" />
        </Link>
      </div>
    </div>
  );
};

export default Day2Page;
