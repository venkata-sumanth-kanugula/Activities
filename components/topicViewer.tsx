"use client";
import { GetChallengeDataByParam, Topics } from "@/utils/challenges";
import { usePathname } from "next/navigation";
import { FC, useMemo } from "react";
import SubHeading from "./subHeading";

const TopicViewer: FC<{ topic: string[] }> = ({ topic }) => {
  const pathname = usePathname();

  const challengeData = useMemo(() => {
    try {
      return GetChallengeDataByParam(pathname.split("/")[2]);
    } catch (err: any) {
      return {
        day: 0, challenge: "", param: "",
        date: "", isDone: false,
        summary: [{ title: "", subtitles: [] }],
        conclusion: [{ title: "", subtitles: [] }],
        searchParams: undefined,
      };
    }
  }, [pathname])

  return (
    <div>
      {topic.includes(Topics.HEADING) && (
        <div className="mb-8">
          <p className="text-right pb-1 font-medium text-slate-400">
            {new Date(challengeData?.date as any).toDateString()}
          </p>
          <h1 className="font-bold text-3xl text-center ">
            {`Challenge${challengeData?.day} - ${challengeData?.challenge}`}
          </h1>
        </div>
      )}
      {topic.includes(Topics.SUMMARY) && challengeData?.summary && (
        <section className="bg-[#ebebeb] border border-gray-300 rounded-[8px] px-5 py-4">
          <SubHeading>Summary</SubHeading>
          {typeof challengeData?.summary === "string" ? (
            <h3 className="font-medium text-xl mb-2">
              {challengeData?.summary}
            </h3>
          ) : typeof challengeData?.summary === "object" ? (
            <ul>
              {challengeData?.summary.map(
                (task: any, taskid: number, arr: any) => (
                  <li
                    key={taskid}
                    className={`${taskid + 1 !== arr.length ? "mb-2" : "mb-0"
                      } `}
                  >
                    <h3 className="font-medium text-xl">{`${task?.title}`}</h3>
                    <ul className="py-1 list-disc pl-10">
                      {task?.subtitles?.map((each: any, index: number) => (
                        <li key={index} className="text-lg">
                          {each}
                        </li>
                      ))}
                    </ul>
                  </li>
                )
              )}
            </ul>
          ) : (
            <h3 className="font-medium text-xl mb-2">
              {challengeData?.summary}
            </h3>
          )}
        </section>
      )}

      {topic.includes(Topics.CONCLUSION) && challengeData?.conclusion && (
        <section className="bg-[#ebebeb] border border-gray-300 rounded-[8px] px-5 py-4">
          <SubHeading>Conclusion</SubHeading>
          {typeof challengeData?.conclusion === "string" ? (
            <h3 className="font-medium text-xl mb-2">
              {challengeData?.conclusion}
            </h3>
          ) : typeof challengeData?.conclusion === "object" ? (
            <ul>
              {challengeData?.conclusion.map(
                (task: any, taskid: number, arr: any) => (
                  <li
                    key={taskid}
                    className={`${taskid + 1 !== arr.length ? "mb-2" : "mb-0"
                      } `}
                  >
                    <h3 className="font-medium text-xl">{`${task?.title}`}</h3>
                    <ul className="py-1 list-disc pl-10">
                      {task?.subtitles?.map((each: any, index: number) => (
                        <li key={index} className="text-lg">
                          {each}
                        </li>
                      ))}
                    </ul>
                  </li>
                )
              )}
            </ul>
          ) : (
            <h3 className="font-medium text-xl mb-2">
              {challengeData?.conclusion}
            </h3>
          )}
        </section>
      )}
    </div>
  );
};

export default TopicViewer;
