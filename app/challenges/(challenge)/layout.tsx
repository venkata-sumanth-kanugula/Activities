import ScrollToTop from "@/components/scrollToTop";
import TopicViewer from "@/components/topicViewer";
import { Topics } from "@/utils/challenges";
import { ArrowLeftCircleIcon } from "@heroicons/react/24/outline";
import { Metadata } from "next";
import Link from "next/link";
import { ReactNode } from "react";

export const metadata: Metadata = {
  title: "100 days of coding challenges",
  description: "100 days of coding challenges in advanced Next.Js",
};

const ChallengesLayout = async ({ children }: { children: ReactNode }) => {
  return (
    <html lang="en">
      <body className="h-screen max-h-screen">
        <div className="flex items-center justify-center h-[8vh] border-b">
          <Link href="/challenges">
            <span className="flex items-center bg-secondary_green p-2 rounded-xl gap-2 hover:gap-3 duration-75 transition border border-primary_green">
              <ArrowLeftCircleIcon className="size-6 text-primary_green" />
              <p className="text-md font-medium text-primary_green">
                Back to Challenges
              </p>
            </span>
          </Link>
        </div>
        <ScrollToTop className="w-screen min-h-[92vh] h-[92vh] max-h-full overflow-auto ">
          <div className="container my-8 w-[75vw]">
            <div className="w-full flex flex-col gap-10 border rounded p-10">
              <TopicViewer topic={[Topics.HEADING, Topics.SUMMARY]} />
              <main>{children}</main>
              <TopicViewer topic={[Topics.CONCLUSION]} />
            </div>
          </div>
        </ScrollToTop>
      </body>
    </html>
  );
};

export default ChallengesLayout;
