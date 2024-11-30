import { redirect } from "next/navigation";
import React from "react";

const HomePage = () => {
  redirect("/Shiva");
  return <div>Home Page</div>;
};

export default HomePage;
