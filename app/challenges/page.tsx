import { ChallengesRoutes } from "@/utils/challenges";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "100 days of coding challenges",
  description: "100 days of coding challenges in advanced Next.Js",
};

const ChallengePage = () => {
  const getSearchParams = (searchParams: any) => {
    if (searchParams && !!Object.keys(searchParams)?.length) {
      let params = new URLSearchParams();
      Object.entries(searchParams).forEach(
        ([key, value]: string[] | any, index: number) => {
          params.set(key, value);
        }
      );
      return params;
    } else return "";
  };

  return (
    <div className="w-[50vw] mx-auto min-h-screen max-h-full">
      <div className="flex flex-col items-center justify-center min-h-screen max-h-full  gap-10">
        <h1 className="text-3xl font-bold">Challenges</h1>
        <div className="flex flex-row flex-wrap gap-3 justify-center">
          {ChallengesRoutes.map((each, index) =>
            each.isDone ? (
              <Link
                href={
                  each?.searchParams &&
                    !!Object.keys(each?.searchParams)?.length
                    ? `/challenges/${each.param}?${getSearchParams(
                      each?.searchParams
                    )}`
                    : `/challenges/${each.param}`
                }
                key={index}
                className={`bg-secondary_green border-primary_green text-primary_green cursor-pointer rounded border px-4 py-1.5 text-lg font-medium`}
              >{`Challenge ${index + 1}`}</Link>
            ) : (
              <span
                key={index}
                className="border-slate-400 bg-slate-200 cursor-not-allowed text-slate-400 rounded border px-4 py-1.5 text-lg font-medium"
              >
                {`Challenge ${index + 1}`}
              </span>
            )
          )}
        </div>
      </div>
    </div>
  );
};

export default ChallengePage;
