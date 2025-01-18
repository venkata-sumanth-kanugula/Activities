import { FC } from "react";
import SyntaxHighlighter from "react-syntax-highlighter";
import { atelierSeasideDark } from "react-syntax-highlighter/dist/cjs/styles/hljs";
import CopyCode from "./copyCode";
import SubHeading from "./subHeading";

const SyntaxPage: FC<{
  fileData: any;
  syntaxTitle?: string;
  isCopyData?: boolean;
  isShowSubHeading?: boolean;
}> = ({ fileData, syntaxTitle, isCopyData, isShowSubHeading = true }) => {
  if (fileData)
    return (
      <div>
        {isShowSubHeading && <SubHeading>Sample Code</SubHeading>}
        <div className="border-slate-400 bg-slate-400 border-2 rounded-[8px]">
          {(syntaxTitle || isCopyData) && (
            <div className="flex items-center flex-row justify-between bg-slate-400 px-2 py-2 rounded-tl-[8px] rounded-tr-[8px]">
              <p className="font-medium text-md text-gray-800">{syntaxTitle}</p>
              {isCopyData && <CopyCode data={fileData} />}
            </div>
          )}
          <SyntaxHighlighter
            language="typescript"
            style={atelierSeasideDark}
            customStyle={{
              borderRadius:
                syntaxTitle || isCopyData ? "0px 0px 8px 8px" : "8px",
              padding: "10px",
            }}
          >
            {fileData}
          </SyntaxHighlighter>
        </div>
      </div>
    );
  else return <></>;
};

export default SyntaxPage;
