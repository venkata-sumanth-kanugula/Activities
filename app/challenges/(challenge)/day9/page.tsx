import SubHeading from "@/components/subHeading";
import SyntaxPage from "@/components/syntax";
import { GetFileData } from "@/utils/getFileData";
import Link from "next/link";
import React from "react";

export const userTypes = [
  { type: "Admin", color: "#8E44AD", isEnabled: true },
  { type: "Editor", color: "#3498DB", isEnabled: true },
  { type: "Viewer", color: "#2ECC71", isEnabled: true },
  { type: "Guest", color: "#F1C40F", isEnabled: true },
  { type: "Moderator", color: "red", isEnabled: false },
];

const Day9Page = () => {
  const fileData = GetFileData("/app/challenges/(challenge)/day9/page.tsx")
  const middlewareFileData = GetFileData("/middleware.ts");
  return (
    <div>
      <h1 className="text-xl font-medium mb-3">Day 9 Page</h1>
      <div className="flex flex-wrap gap-3 my-3">
        <SubHeading>Output</SubHeading>
        {userTypes.map((each, index) => (
          <Link
            href={`/challenges/day9/${each.type}`}
            key={index}
            style={{ backgroundColor: each.color }}
            className={`px-4 py-2 font-medium rounded `}
          >
            {each.type}
          </Link>
        ))}
      </div>
      <SyntaxPage fileData={fileData} syntaxTitle="/app/challenges/(challenge)/day9/page.tsx" />
      <SyntaxPage fileData={middlewareFileData} syntaxTitle="/middleware.ts" />
    </div>
  );
};

export default Day9Page;
