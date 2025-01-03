import ChallengesJSON from "../public/challenges.json";

interface IChallengeTask {
  title: string;
  subtitles?: string[];
}

export interface IChallengeJSON {
  day: number;
  challenge: string;
  param: string;
  date: string;
  isDone: boolean;
  summary: string | IChallengeTask[];
  conclusion: string | IChallengeTask[];
}

export const ChallengesParams = ChallengesJSON.filter(
  (each) => each.isDone
).map((each: IChallengeJSON) => each.param);

export const GetChallengeDataByParam = (param: string) => {
  if (!param) return;
  return ChallengesJSON.find((each) => each.param === param);
};

export const ChallengesRoutes = ChallengesJSON.map(
  ({ param, isDone, challenge }) => ({
    param,
    isDone,
    challenge,
  })
);

export const Topics = {
  HEADING: "HEADING",
  SUMMARY: "SUMMARY",
  CONCLUSION: "CONCLUSION",
};
