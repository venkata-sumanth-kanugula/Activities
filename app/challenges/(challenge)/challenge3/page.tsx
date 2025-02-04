import SubHeading from "@/components/subHeading";
import SyntaxPage from "@/components/syntax";
import { GetFileData } from "@/utils/getFileData";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import { redirect } from "next/navigation";

export default async function Challenge3Page() {
  const fileData = GetFileData("/app/challenges/(challenge)/challenge3/page.tsx");
  const handleFormSubmit = async (formData: FormData) => {
    "use server";
    const param = formData.get("Param");

    if (!param || typeof param !== "string" || param.trim() === "") {
      return;
    }

    redirect(`/challenges/challenge3/${param}`);
  };
  return (
    <div className="flex gap-5 flex-col">
      <div>
        <SubHeading>{"Output"}</SubHeading>
        <h1 className="font-semibold text-xl mb-2">challenge 3 Page</h1>
        <form action={handleFormSubmit}>
          <div className="flex items-center gap-4">
            <section>
              <label htmlFor="Param"></label>
              <input
                type="text"
                name="Param"
                id="Param"
                required
                title="Enter only Alphabets and Integers"
                autoComplete="off"
                placeholder="Enter dynamic param route"
                pattern="^[A-Za-z0-9]+$"
                className="border border-primary_green rounded px-3 py-2"
              />
            </section>
            <button
              name="Navigate"
              id="Navigate"
              type="submit"
              className={`bg-secondary_green border border-primary_green text-primary_green font-medium py-1 px-2 rounded disabled:grayscale flex gap-3 items-center`}
            >
              <span>Navigate</span>
              <ArrowRightIcon className="size-4 text-primary_green font-bold" />
            </button>
          </div>
        </form>
      </div>
      <SyntaxPage
        fileData={fileData}
        syntaxTitle={"/app/challenges/(challenge)/challenge3/page.tsx"}
        isCopyData
      />
    </div>
  );
}
