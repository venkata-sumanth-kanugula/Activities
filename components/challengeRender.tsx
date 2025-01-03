import { FC } from "react";
import Day1Page from "./day1/day1";

const ChallengesComponents: any = {
  day1: <Day1Page />,
};

const ChallengeRender: FC<{ param: string }> = ({ param }) => {
  if (param)
    return (
      <div>
        <div>{ChallengesComponents[param]}</div>
      </div>
    );
  else return null;
};

export default ChallengeRender;
