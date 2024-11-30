import React from "react";
import Image from "next/image";

export const metadata = {
  title: "Lord Shiva",
  description: "Coded Lord Shiva idol using HTML and tailwind CSS in Next js",
};

const ShivaPage = () => {
  return (
    <div className="w-screen h-screen bg-[#181816] relative">
      <div className="absolute top-20 -left-40 -rotate-[45deg] bg-[#6b6b6b] border-white border-2 pl-[10.5rem] pr-[5rem] py-1.5">
        <h5 className="text-2xl font-extrabold text-black pl-5">LORD SHIVA</h5>
        <p className="text-md font-bold text-slate-200">By: SUMANTH VENKATA</p>
      </div>
      <div className="w-screen h-screen flex items-center justify-center">
        <div className="w-[35rem] h-[35rem] bg-[#7f7f7f] border-black border-[15px] animate-[blinkShadow_10s_ease-out_infinite] rounded-full flex flex-col items-center justify-center relative">
          <div className="border-white border-[10px] w-full h-full rounded-full flex flex-col items-center justify-center relative">
            {/* chakra icon */}
            <Image
              src={"/chakra.svg"}
              layout="fill"
              alt="chakra"
              className="animate-spinSlow opacity-30"
            />

            <div className="flex flex-col items-center justify-center  animate-[blinkShadow_10s_ease-out_infinite]">
              {/* shiva Head container */}
              <div className="flex flex-col items-center justify-center relative">
                <ul className="w-28 h-44 bg-black relative rounded-t-[55px] flex flex-col items-center justify-center ">
                  {[1, 2, 3].map((each, index) => (
                    <li
                      key={index + each}
                      className={`w-[3.8rem] h-2 bg-white rounded mb-2 shadow-[0px_0px_4px_red] relative ${
                        index === 1
                          ? "after:content-[''] after:absolute after:w-3.5 after:h-3.5 after:bg-[red] after:rounded-full after:top-[-2.5px] after:left-6"
                          : ""
                      }`}
                    />
                  ))}
                </ul>
                {/* shiva moon container */}
                <div className="absolute -right-[110px] -top-[35px]">
                  <div className="w-12 h-12 relative before:content-[''] before:absolute before:w-[200%] before:h-[200%] before:rounded-full before:top-0 before:right-0 before:shadow-[-20px_10px_0px_0px_white] " />
                </div>
              </div>
              {/* Shiva Sub Header */}
              {/* 16px 16px 0px 16px */}
              <div className="w-72 h-7 bg-black rounded-t-2xl rounded-bl-2xl translate-x-5 relative after:content-[''] after:absolute after:w-4 after:h-8 after:bg-black after:right-0 after:top-5">
                <div className="absolute right-4 top-7">
                  {/* Shiva curved corner */}
                  <div className="w-8 h-6 border-r-black border-r border-t-none border-l-none border-b-none overflow-hidden relative before:content-[''] before:block before:absolute before:w-[200%] before:h-[200%] before:rounded-full before:top-0 before:right-0 before:shadow-[15px_-15px_0px_0px_black] " />
                </div>
              </div>
              {/* shiva top bar */}
              <div className="w-44 h-4 rounded-b-2xl bg-black" />
              {/* shiva top rack */}
              <div className="w-32 h-8 bg-black rounded-b-[50px]" />
              {/* shiva middle rack */}
              <div className="w-20 h-2 bg-black rounded-[45%]" />
              {/* shiva bottom rack */}
              <div className="w-32 h-8 bg-black rounded-t-[50px]" />
              {/* shiva bottom bar */}
              <div className="w-56 h-8 rounded-t-2xl bg-black" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShivaPage;
