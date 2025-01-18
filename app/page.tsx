// import { redirect } from "next/navigation";
// import React from "react";

// const HomePage = () => {
//   redirect("/Shiva");
//   return <div>Home Page</div>;
// };

// export default HomePage;


import { getApiHandlerData2 } from '@/utils/day10Utils';
import React from 'react';


const Day10Page = async () => {
  const data = await getApiHandlerData2();
  console.log({ data }, "😂😂😂😂😂😂😂");
  return (
    <div>
      <h1>Index page = {process.env.NEXT_PUBLIC_BASE_URL}</h1>
      {/* <p>{JSON.stringify(getData, null, 2)}</p> */}
    </div>
  )
}

export default Day10Page
