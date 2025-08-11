import React from "react";
import { useEffect } from "react";
import { useRef } from "react";
import { useSelector } from "react-redux";

function Message({ message }) {
  const msgref = useRef(null);
  const { selectedUser, user } = useSelector((state) => state.user);

  useEffect(() => {
    if (msgref.current) {
      msgref.current.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  return (
    <>
      <div
        ref={msgref}
        className={`chat ${message?.senderId === user?._id ? "chat-end" : "chat-start"}`}
      >
        <div className="chat-image avatar">
          <div className="w-10 rounded-full">
            <img
              alt="placeholder img"
              src={
                message?.senderId === user?._id
                  ? user?.avatar
                  : selectedUser?.avatar
              }
            />
          </div>
        </div>
        <div className="chat-header">
          <time className="text-xs opacity-50">
            {new Date(message?.createdAt).toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </time>
        </div>
        <div className="chat-bubble">{message?.message}</div>
      </div>
    </>
  );
}

export default Message;
