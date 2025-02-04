import React from "react";
import SubHeading from "@/components/subHeading";
import Link from "next/link";
import { GetFileData } from "@/utils/getFileData";
import SyntaxPage from "@/components/syntax";

const GetRenderDataForLoading = async () => {
  const array = [
    "React.JS",
    "Next.Js",
    "HTML",
    "CSS",
    "Javascript",
    "Typescript",
  ];
  return new Promise((resolve: any, reject: any) => {
    setTimeout(() => {
      resolve(array);
    }, 5000);
  }).then((res) => res) as any;
};

export default async function Challenge4Page() {
  //   throw new Error("Error throwed");
  const renderData: any[] = await GetRenderDataForLoading();
  const pageFileData = GetFileData("/app/challenges/(challenge)/challenge4/page.tsx");
  const loadingFileData = GetFileData(
    "/app/challenges/(challenge)/challenge4/loading.tsx"
  );
  const errorFileData = GetFileData(
    "/app/challenges/(challenge)/challenge4/error.tsx"
  );
  const errorTaskFileData = GetFileData(
    "/app/challenges/(challenge)/challenge4/errorTask/page.tsx"
  );
  return (
    <div className="flex gap-5 flex-col">
      <div>
        <SubHeading>Output</SubHeading>
        <h1 className="font-medium text-lg">challenge4Page</h1>
        <div>
          <SubHeading>Loading</SubHeading>
          <div className="flex flex-wrap gap-4 mt-2 text-lg">
            {!!renderData?.length &&
              renderData?.map((each, index) => (
                <p className="bg-slate-200 rounded px-4 py-1" key={index}>
                  {each}
                </p>
              ))}
          </div>
        </div>

        <div className="mt-4">
          <SubHeading>Error</SubHeading>
          <Link
            href="/challenges/challenge4/errorTask"
            className="text-red-200 bg-red-600 py-2 px-4 rounded mt-4"
          >
            Throw Error
          </Link>
          <div className="mt-2">
            <h3 className="font-medium text-xl">{`Note`}</h3>
            <ul className="py-1 list-disc pl-10">
              {[
                "error.tsx or error.js must be client component",
                "Automatic triggered error will be viewed in error.tsx file",
                "global-error.js is only enabled in production. In development, our error overlay will show instead.",
              ].map((each: any, index: number) => (
                <li key={index} className="text-lg">
                  {each}
                </li>
              ))}
            </ul>
          </div>
          <p></p>
        </div>
      </div>

      <SyntaxPage
        fileData={loadingFileData}
        syntaxTitle={"/app/challenges/(challenge)/challenge4/loading.tsx"}
        isCopyData
      />
      <SyntaxPage
        fileData={errorFileData}
        syntaxTitle={"/app/challenges/(challenge)/challenge4/error.tsx"}
        isCopyData
      />
      <SyntaxPage
        fileData={pageFileData}
        syntaxTitle={"/app/challenges/(challenge)/challenge4/page.tsx"}
        isCopyData
      />
      <SyntaxPage
        fileData={errorTaskFileData}
        syntaxTitle={"/app/challenges/(challenge)/challenge4/errorTask/page.tsx"}
        isCopyData
      />
    </div>
  );
}
