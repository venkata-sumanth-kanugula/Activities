import SharedContextProvider from "@/components/challenges/challenge8/sharedContext.component";
import { ReactNode } from "react";

const Challenge8Layout = ({ children }: { children: ReactNode }) => {
  return (
    <SharedContextProvider>
      <div>{children}</div>
    </SharedContextProvider>
  );
};

export default Challenge8Layout;
