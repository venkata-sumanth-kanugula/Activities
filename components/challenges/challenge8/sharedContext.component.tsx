"use client";
import { createContext, ReactNode, useEffect, useState } from "react";

export const SharedContext = createContext<never | any>(null);

const accessKey = "challenge8_sharedState";
const SharedContextProvider = ({ children }: { children: ReactNode }) => {
  const [sharedState, setSharedState] = useState("Initial State");

  const handleSharedState = (data: string) => {
    setSharedState(data);
    sessionStorage.setItem(accessKey, data);
  };

  useEffect(() => {
    let data = sessionStorage.getItem(accessKey);
    setSharedState(data ? data : "Initail Shared State");
  }, []);

  return (
    <SharedContext.Provider value={[sharedState, handleSharedState]}>
      {children}
    </SharedContext.Provider>
  );
};

export default SharedContextProvider;
