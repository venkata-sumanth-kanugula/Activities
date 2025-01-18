import React from "react";
import { NoSymbolIcon } from "@heroicons/react/24/outline";
import { GoBackButton } from "@/components/StyledComponents";

const NotAllowedPage = () => {
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex flex-row gap-4 items-center bg-red-300 px-4 py-2 justify-center rounded">
        <NoSymbolIcon className="size-8 text-red-700 font-bold" />
        <h1 className="text-2xl text-red-700 font-medium">Not Allowed</h1>
      </div>
      <GoBackButton />
    </div>
  );
};

export default NotAllowedPage;
