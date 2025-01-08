import fs from "node:fs";
import path from "path";

export const GetFileData = (filePath: string) => {
  try {
    if (filePath.includes("/")) {
      const splittedPaths = filePath.split("/").filter((each) => each !== "");
      const joinedPath = path.join(process.cwd(), ...splittedPaths);
      const fileData = fs.readFileSync(joinedPath, "utf-8");
      return fileData ? fileData : "";
    } else return "";
  } catch (error) {
    return "";
  }
};
