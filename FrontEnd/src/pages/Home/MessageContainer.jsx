import React, { useEffect, useState } from "react";
import User from "../../components/User";
import Message from "../../components/Message";
import { IoSend } from "react-icons/io5";
import { useDispatch, useSelector } from "react-redux";
import { IoChatbubblesOutline } from "react-icons/io5";
import {
  getMessageThunk,
  sendMessageThunk,
} from "../../store/slice/message/message.thunk";
import { LuMessageSquareOff } from "react-icons/lu";
function MessageContainer() {
  const [sendMessage, setSendMessage] = useState("");
  const { selectedUser } = useSelector((state) => state.user);
  const { messages } = useSelector((state) => state.message);
  const dispatch = useDispatch();

  useEffect(() => {
    if (selectedUser?._id) {
      dispatch(getMessageThunk({ otherParticipantId: selectedUser?._id }));
    }
  }, [selectedUser]);

  function sendMsgHandler(e) {
    setSendMessage(e.target.value);
  }

  function sendingMessage() {
    if (selectedUser?._id) {
      dispatch(
        sendMessageThunk({
          receiverId: selectedUser?._id,
          message: sendMessage,
        }),
      );

      setSendMessage("");
    }
  }

  return (
    <>
      {selectedUser ? (
        <div className="flex h-screen w-full flex-col">
          <div className="bor mt-2 border-b border-b-white/10 p-0 px-3">
            <User user={selectedUser} />
          </div>
          <div className="h-full w-full overflow-y-auto p-3">
            {messages?.length > 0 ? (
              messages.map((message) => (
                <Message key={message?._id} message={message} />
              ))
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center text-gray-400">
                <LuMessageSquareOff size={50} />
                <p className="mt-2 text-2xl">No messages yet</p>
              </div>
            )}
          </div>
          <div className="flex w-full items-start justify-between gap-2 p-3">
            <input
              type="text"
              placeholder="Type a message..."
              value={sendMessage}
              onChange={sendMsgHandler}
              className="w-full rounded-md bg-[#283542] px-4 py-[0.6rem] focus:border-none focus:outline-none"
            />
            <button
              onClick={sendingMessage}
              className="flex w-[5%] items-center justify-center rounded-md bg-[#283542] px-4 py-[0.6rem] active:scale-[0.98]"
            >
              <IoSend size={22} />
            </button>
          </div>
        </div>
      ) : (
        <div className="flex h-screen w-full items-center justify-center text-gray-400">
          <div className="flex flex-col items-center">
            <IoChatbubblesOutline size={50} />
            <p className="mt-2 text-2xl">Pick someone and start chatting!</p>
          </div>
        </div>
      )}
    </>
  );
}

export default MessageContainer;
