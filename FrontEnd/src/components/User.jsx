import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { setSelectedUser } from "../store/slice/user/user.slice";

function User({ user, hoverable = false }) {
  const { selectedUser } = useSelector((state) => state.user);
  const { onlineUsers } = useSelector((state) => state.socket);

  const dispatch = useDispatch();

  const handleClick = () => {
    dispatch(setSelectedUser(user));
  };

  const isOnline = onlineUsers?.includes(user._id);

  console.log(isOnline, user._id, onlineUsers);

  return (
    <div
      className={`mb-3 flex items-center gap-3 ${hoverable ? "cursor-pointer rounded-md p-2 hover:bg-gray-700" : ""} ${hoverable && user?._id === selectedUser?._id && "bg-gray-700"}`}
      onClick={hoverable ? handleClick : undefined}
    >
      <div className={`avatar ${isOnline && "avatar-online"}`}>
        <div className="w-12 rounded-full">
          <img src={user?.avatar} />
        </div>
      </div>
      <div>
        <h2 className="line-clamp-1">{user?.fullName}</h2>
        <p className="text-xs opacity-80">{user?.username}</p>
      </div>
    </div>
  );
}

export default User;
