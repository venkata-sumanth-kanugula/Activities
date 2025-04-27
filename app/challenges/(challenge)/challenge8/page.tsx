import SyntaxPage from "@/components/syntax";
import { GetFileData } from "@/utils/getFileData";
import dynamic from "next/dynamic";

const challenge8Page = () => {
  const fileData = GetFileData(
    "/components/challenges/challenge8/sharedState.component.tsx"
  );
  const SharedStateComponent = dynamic(
    () => import("@/components/challenges/challenge8/sharedState.component"),
    { loading: () => <p>Loading...</p> }
  );
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-xl font-medium">Shared state page</h1>
      <SyntaxPage
        fileData={fileData}
        syntaxTitle={"/components/challenges/challenge8/sharedState.component.tsx"}
        isCopyData
      />
      <SharedStateComponent />
    </div>
  );
};

export default challenge8Page;
