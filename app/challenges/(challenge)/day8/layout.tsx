import SharedContextProvider from "@/components/challenges/day8/sharedContext.component";
import { ReactNode } from "react";

const Day8Layout = ({ children }: { children: ReactNode }) => {
  return (
    <SharedContextProvider>
      <div>{children}</div>
    </SharedContextProvider>
  );
};

export default Day8Layout;
