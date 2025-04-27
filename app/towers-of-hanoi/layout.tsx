import { Metadata } from "next";
import { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Tower of Hanoi",
  description: "Let's play a legendary game Tower of Hanoi",
};

const Layout = ({ children }: { children: ReactNode }) => {
  return (
    <html lang="en">
      <body className={`min-w-screen min-h-screen`}>
        {children}
      </body>
    </html>
  );
};

export default Layout;
