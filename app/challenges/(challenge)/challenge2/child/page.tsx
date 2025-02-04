import SubHeading from "@/components/subHeading";
import SyntaxPage from "@/components/syntax";
import { GetFileData } from "@/utils/getFileData";
import Link from "next/link";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";

const ChildPage = () => {
  const pageFileData = GetFileData(
    "/app/challenges/(challenge)/challenge2/child/page.tsx"
  );
  const layoutFileData = GetFileData(
    "/app/challenges/(challenge)/challenge2/child/layout.tsx"
  );
  return (
    <div className="flex gap-5 flex-col my-2">
      <SyntaxPage
        fileData={layoutFileData}
        syntaxTitle="/app/challenges/(challenge)/challenge2/child/layout.tsx"
        isCopyData
      />
      <SyntaxPage
        fileData={pageFileData}
        syntaxTitle="/app/challenges/(challenge)/challenge2/child/page.tsx"
        isCopyData
      />
      <div className="flex flex-col items-start justify-start">
        <SubHeading>Output</SubHeading>
        <h1 className="mb-2">Child Page</h1>
        <Link
          href={"/challenges/challenge2"}
          className="bg-slate-400  p-2 rounded flex items-center justify-center gap-2"
        >
          <ArrowLeftIcon className="size-5" />
          <p>Back to parent page</p>
        </Link>
      </div>
    </div>
  );
};

export default ChildPage;
