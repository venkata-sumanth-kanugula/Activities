import { Metadata, Viewport } from "next";
import React from "react";
import { geistMono, geistSans } from "../layout";

export const metadata: Metadata = {
  title: "Lord Shiva",
  description: "Coded Lord Shiva idol using HTML and tailwind CSS in Next js",
};

export const viewport: Viewport = {
  width: 980,
};

const Layout = ({ children }: any) => {
  return (
    <html lang="en">
      <body
        className={`min-w-screen min-h-screen bg-[#181816] ${geistSans.variable} ${geistMono.variable} antialiased `}
      >
        {children}
      </body>
    </html>
  );
};

export default Layout;
