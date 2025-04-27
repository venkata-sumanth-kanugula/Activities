"use client";
import { GoBackButton } from "@/components/StyledComponents";
import { FC, useEffect, useState } from "react";

const GetItems = () => {
  const array = [
    "React.JS",
    "Next.Js",
    "HTML",
    "CSS",
    "Javascript",
    "Typescript",
  ];
  return new Promise((resolve: any, reject: any) => {
    setTimeout(() => {
      resolve(array);
    }, 1500);
  }).then((res) => res) as any;
};

const ClientPage: FC = () => {
  const [items, setItems] = useState<string[]>([]);

  useEffect(() => {
    handleGetItems();
  }, []);

  const handleGetItems = async () => {
    setItems(await GetItems());
  };

  return (
    <div className="flex gap-5 flex-col">
      <div className="flex flex-col gap-3 items-start">
        <h1 className="text-xl font-medium">Client side rendered page</h1>
        <div className="flex flex-wrap gap-4 text-lg">
          {!!items?.length ? (
            items?.map((each, index) => (
              <p className="bg-slate-200 rounded px-4 py-1" key={index}>
                {each}
              </p>
            ))
          ) : (
            <p>{"Loading....🔃🔃"}</p>
          )}
        </div>
        <GoBackButton />
      </div>
    </div>
  );
};

export default ClientPage;
