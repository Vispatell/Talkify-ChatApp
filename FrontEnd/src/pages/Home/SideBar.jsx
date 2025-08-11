import React from "react";
import SearchBar from "../../components/SearchBar";
import User from "../../components/User";
import { useDispatch, useSelector } from "react-redux";
import { logoutUserThunk } from "../../store/slice/user/user.thunk";

function SideBar() {
  const dispatch = useDispatch();
  const { filteredUsers, user } = useSelector((state) => state.user);

  function logoutHandler() {
    dispatch(logoutUserThunk());
  }

  return (
    <div className="flex h-screen w-full max-w-[20rem] flex-col border-r border-r-white/10">
      <h1 className="mt-2 text-center text-4xl font-bold">
        <span className="text-yellow-500">Talk</span>ify
      </h1>
      <div className="mt-2 p-3">
        <SearchBar />
      </div>
      <div className="h-full overflow-y-auto px-3">
        {filteredUsers?.length > 0 ? (
          filteredUsers.map((user) => (
            <User key={user?._id} user={user} hoverable={true} />
          ))
        ) : (
          <p className="py-4 text-center text-gray-500">No users found</p>
        )}
      </div>
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center gap-3">
          <div className="avatar">
            <div className="w-10 rounded-full ring-2 ring-primary ring-offset-2 ring-offset-base-100">
              <img src={user?.avatar} />
            </div>
          </div>
          <h3 className="text-lg opacity-75">{user?.username}</h3>
        </div>
        <button
          onClick={logoutHandler}
          className="rounded-xl bg-[#FF4141] px-3 py-2 font-semibold active:scale-[0.98]"
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default SideBar;
