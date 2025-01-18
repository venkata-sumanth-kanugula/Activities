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
  searchParams?: any;
}

export const ChallengesParams = ChallengesJSON.filter(
  (each) => each.isDone
).map((each: IChallengeJSON) => each.param);

export const GetChallengeDataByParam = (param: string) => {
  if (!param) return;
  return ChallengesJSON.find((each) => each.param === param);
};

export const ChallengesRoutes = ChallengesJSON.map(
  ({ param, isDone, challenge, searchParams }) => ({
    param,
    isDone,
    challenge,
    searchParams,
  })
);

export const Topics = {
  HEADING: "HEADING",
  SUMMARY: "SUMMARY",
  CONCLUSION: "CONCLUSION",
};


export const UserTypesData = [
  { type: "Admin", color: "#8E44AD", isEnabled: true },
  { type: "Editor", color: "#3498DB", isEnabled: true },
  { type: "Viewer", color: "#2ECC71", isEnabled: true },
  { type: "Guest", color: "#F1C40F", isEnabled: true },
  { type: "Moderator", color: "red", isEnabled: false },
];