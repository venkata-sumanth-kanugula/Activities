import SubHeading from "@/components/subHeading";
import Link from "next/link";
import React from "react";

export default function challenge5Page() {
  return (
    <div>
      <SubHeading>
        Examples of server and client side rendererd pages
      </SubHeading>
      <div className="flex items-center gap-5 mt-2">
        <Link
          href={"/challenges/challenge5/serverPage"}
          className="bg-green-600  text-white rounded text-lg px-4 py-2"
        >
          Server Page
        </Link>
        <Link
          href={"/challenges/challenge5/clientPage"}
          className="bg-blue-600  text-white rounded text-lg px-4 py-2"
        >
          Client Page
        </Link>
      </div>
    </div>
  );
}
