"use client";
import { createContext, ReactNode, useEffect, useState } from "react";

export const SharedContext = createContext<
  [string, { (data: string): void }] | any
>(null);

const accessKey = "day8_sharedState";

const Day8Layout = ({ children }: { children: ReactNode }) => {
  const [sharedState, setSharedState] = useState<string>();

  const handleSharedState = (data: string) => {
    setSharedState(data);
    sessionStorage.setItem(accessKey, data);
  };

  useEffect(() => {
    let data = sessionStorage.getItem(accessKey);
    setSharedState(data ? data : "Initail Shared State");
  }, []);

  return (
    <div>
      <SharedContext.Provider value={[sharedState, handleSharedState]}>
        {children}
      </SharedContext.Provider>
    </div>
  );
};

export default Day8Layout;
