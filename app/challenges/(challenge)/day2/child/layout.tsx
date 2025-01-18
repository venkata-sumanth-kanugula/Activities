import { ReactNode } from "react";

const Layout = ({ children }: { children: ReactNode }) => {
  return (
    <div>
      <h5 className="bg-green-200 p-2 my-1">Child Layout Header</h5>
      <div>{children}</div>
      <h5 className="bg-green-200 p-2 my-1">Child Layout Footer</h5>
    </div>
  );
};

export default Layout;
