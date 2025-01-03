import ChallengeRender from "@/components/challengeRender";

const ChallengePage = async ({ params }: any) => {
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
      </div>
    </div>
  );
  // } else return notFound();
};

export default ChallengePage;
