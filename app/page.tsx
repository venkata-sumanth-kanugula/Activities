// import { redirect } from "next/navigation";
// import React from "react";

// const HomePage = () => {
//   redirect("/Shiva");
//   return <div>Home Page</div>;
// };

// export default HomePage;


import { Base_Url } from '@/utils/day10Utils';
import React from 'react';


const getTodosData = async () => {
  const api_url = `${Base_Url}/api/day10`;
  const response = await fetch(api_url, { cache: "no-store", next: { revalidate: 0 } });
  if (!response.ok) {
    return { message: "error occuered", api_url, response }
  }
  const result = await response.json();
  return { result, api_url };

}


const Day10Page = async () => {
  if (!Base_Url) {
    return <p>No Base Url found</p>
  }
  const data = await getTodosData();
  console.log({ data }, "😂😂😂😂😂😂😂");
  return (
    <div>
      <h1>Index page = {process.env.NEXT_PUBLIC_BASE_URL}</h1>
      {/* <p>{JSON.stringify(getData, null, 2)}</p> */}
    </div>
  )
}

export default Day10Page
