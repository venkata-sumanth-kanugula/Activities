"use client";
import { SharedContext } from "@/app/challenges/(challenge)/day8/layout";
import SubHeading from "@/components/subHeading";
import SyntaxPage from "@/components/syntax";
import { useContext } from "react";

const SharedStateComponent = () => {
  const [sharedState, handleSharedState] = useContext(SharedContext);

  return (
    <div className="flex flex-col gap-3 ">
      <SubHeading>Output</SubHeading>
      <SyntaxPage
        fileData={JSON.stringify(sharedState, null, 2)}
        syntaxTitle="Shared State by React Context"
        isShowSubHeading={false}
      />
      <textarea
        placeholder="Enter value to change shared state"
        rows={3}
        value={sharedState}
        onChange={(e: any) => handleSharedState(e.target.value)}
        className="border border-primary_green rounded p-3 w-72 font-medium text-lg"
      />
    </div>
  );
};

export default SharedStateComponent;
