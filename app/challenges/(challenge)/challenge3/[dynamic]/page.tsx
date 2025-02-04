import SubHeading from "@/components/subHeading";
import SyntaxPage from "@/components/syntax";
import { GetFileData } from "@/utils/getFileData";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";
import Link from "next/link";

const DynamicParamPage = async ({
  params,
}: {
  params: Promise<{ dynamic: string }>;
}) => {
  const dynamicParam = (await params).dynamic;
  const fileData = GetFileData(
    "/app/challenges/(challenge)/challenge3/[dynamic]/page.tsx"
  );
  return (
    <div className="flex gap-5 flex-col">
      <div>
        <SubHeading>{"Output"}</SubHeading>
        <h1 className="text-xl font-semibold mb-1.5">Dynamic Params Page</h1>
        <p className="text-lg">
          {`Param: `}
          <span className="text-lg font-medium bg-secondary_green text-primary_green px-2 rounded pb-1">
            {dynamicParam}
          </span>
        </p>
        <Link href={"/challenges/challenge3"} className="flex justify-start mt-3">
          <div className="flex items-center gap-2 bg-slate-400 rounded px-2 py-1 font-medium">
            <ArrowLeftIcon className="size-4" />
            <span>Go back</span>
          </div>
        </Link>
      </div>
      <SyntaxPage
        fileData={fileData}
        isCopyData
        syntaxTitle={"/app/challenges/(challenge)/challenge3/[dynamic]/page.tsx"}
      />
    </div>
  );
};

export default DynamicParamPage;
