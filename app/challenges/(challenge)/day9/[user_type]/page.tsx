import { GoBackButton } from "@/components/StyledComponents";
import { UserTypesData } from "@/utils/challenges";

const UserTypePage = async ({ params, }: { params: Promise<{ user_type: string }> }) => {
  const { user_type } = await params;
  const userData = UserTypesData.find((each) => each?.type === user_type);
  return (
    <div>
      <h1 className="font-semibold text-xl">User type Page</h1>
      <div className="flex gap-3 items-center my-3">
        <p className="font-medium text-lg">User type -</p>
        <p
          style={{ backgroundColor: userData?.color }}
          className="px-2 py-1 rounded text-white font-medium text-lg">
          {user_type}
        </p>
      </div>
      <GoBackButton />
    </div>
  );
};

export default UserTypePage;
