import { FaRegUser } from "react-icons/fa";

function NoUsersFound() {
  return (
    <>
        <div className="flex flex-col items-center justify-center py-16 text-center w-full col-span-3">
            <div className="size-16 rounded-full bg-base-300 flex items-center justify-center mb-4">
                <FaRegUser className="size-8 text-base-content opacity-40" />
            </div>
            <h3 className="text-lg font-semibold mb-2">No recommendations yet</h3>
            <p className="text-base-content opacity-70 max-w-md">
            When we find people you might know or want to connect with, they’ll show up here.
            </p>
        </div>
    </>
  );
}

export default NoUsersFound;