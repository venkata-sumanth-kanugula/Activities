"use server";
import ChallengeRender from "@/components/challengeRender";
import Day1Page from "@/components/day1/day1";

const ChallengePage = async ({
  params,
}: {
  params: Promise<{ challenge: string }>;
}) => {
  try {
    const challengeName = (await params).challenge;

    // if (ChallengesParams.includes(challengeName)) {
    // const filePath = path.join(
    //   process.cwd(),
    //   "components",
    //   challengeName,
    //   `${challengeName}.tsx`
    // );
    // const fileData = fs.readFileSync(filePath, "utf-8");
    return (
      <div>
        <div>
          <ChallengeRender param={challengeName} />
          {/* <Day1Page /> */}
          {JSON.stringify(challengeName, null, 2)}
        </div>
      </div>
    );
    // } else return notFound();
  } catch (error) {
    return <p>Error occured</p>;
  }
};

export default ChallengePage;
