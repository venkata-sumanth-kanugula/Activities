import { FC, ReactNode } from "react";

const SubHeading: FC<{ children: ReactNode }> = ({ children }) => {
  return (
    <h1 className="text-xl font-semibold underline mb-2">{`${children}:`}</h1>
  );
};

export default SubHeading;
