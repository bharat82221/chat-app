import { CiBellOn } from "react-icons/ci";


function NoNotificationsFound() {
  return (
    <>
        <h1 className="text-4xl font-bold text-white mb-8 mt-4 ml-2 text-center mr-3">Notifications</h1>
        <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="size-16 rounded-full bg-base-300 flex items-center justify-center mb-4">
            <CiBellOn className="size-8 text-base-content opacity-40" />
        </div>
        <h3 className="text-lg font-semibold mb-2">No notifications yet</h3>
        <p className="text-base-content opacity-70 max-w-md">
            When you receive friend requests or messages, they'll appear here.
        </p>
        </div>
    </>
  );
}

export default NoNotificationsFound;