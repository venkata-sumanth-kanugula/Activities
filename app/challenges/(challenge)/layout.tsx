"use server";
import TopicViewer from "@/components/topicViewer";
import { Topics } from "@/utils/challenges";
import { Metadata } from "next";
import { ReactNode } from "react";

export const metadata: Metadata = {
  title: "100 days of coding challenges",
  description: "100 days of coding challenges in advanced Next.Js",
};

const ChallengesLayout = async ({ children }: { children: ReactNode }) => {
  return (
    <html lang="en">
      <body className="w-[75vw] container py-7">
        <div className="w-full flex flex-col gap-10 border rounded p-10">
          <TopicViewer topic={[Topics.HEADING, Topics.SUMMARY]} />
          <main>{children}</main>
          <TopicViewer topic={[Topics.CONCLUSION]} />
        </div>
      </body>
    </html>
  );
};

export default ChallengesLayout;
