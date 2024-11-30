import { Metadata, Viewport } from "next";
import React, { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Lord Shiva",
  description: "Coded Lord Shiva idol using HTML and tailwind CSS in Next js",
};

export const viewport: Viewport = {
  width: 980,
};

const Layout = ({ children }: { children: ReactNode }) => {
  return (
    <html lang="en">
      <body className={`min-w-screen min-h-screen bg-[#181816]`}>
        {children}
      </body>
    </html>
  );
};

export default Layout;
