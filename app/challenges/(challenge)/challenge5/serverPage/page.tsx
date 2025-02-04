import React from "react";
import SubHeading from "@/components/subHeading";
import { GoBackButton } from "@/components/StyledComponents";
import { GetFileData } from "@/utils/getFileData";
import SyntaxPage from "@/components/syntax";

const GetItems = async () => {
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
    }, 1500);
  }).then((res) => res) as any;
};

export default async function ServerPage() {
  const fileData = GetFileData(
    "/app/challenges/(challenge)/challenge5/serverPage/page.tsx"
  );
  const items: any[] = await GetItems();
  return (
    <div className="flex gap-5 flex-col">
      <div className="flex flex-col gap-3 items-start">
        <SubHeading>Output</SubHeading>
        <h1 className="text-xl font-medium">Server side rendered page</h1>
        <div className="flex flex-wrap gap-4 text-lg">
          {!!items?.length &&
            items?.map((each, index) => (
              <p className="bg-slate-200 rounded px-4 py-1" key={index}>
                {each}
              </p>
            ))}
        </div>
        <GoBackButton />
      </div>
      <SyntaxPage
        fileData={fileData}
        syntaxTitle="/app/challenges/(challenge)/challenge5/serverPage/page.tsx"
        isCopyData
      />
    </div>
  );
}
