import React from "react";
import SideBar from "./SideBar";
import MessageContainer from "./MessageContainer";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import {
  intializeSocket,
  setOnlineUsers,
} from "../../store/slice/socket/socket.slice";
import { setNewMessage } from "../../store/slice/message/message.slice";

function Home() {
  const { user, isAuthenticated, selectedUser } = useSelector(
    (state) => state.user,
  );
  const { socket, onlineUsers } = useSelector((state) => state.socket);

  const dispatch = useDispatch();

  useEffect(() => {
    if (isAuthenticated) {
      dispatch(intializeSocket(user?._id));
    }
  }, [isAuthenticated]);

  useEffect(() => {
    if (!socket) return;

    socket.on("onlineUsers", (onlineUsers) => {
      dispatch(setOnlineUsers(onlineUsers));
    });

    socket.on("newMessage", (newMessage) => {
      if (
        newMessage.senderId === selectedUser?._id ||
        newMessage.receiverId === selectedUser?._id
      ) {
        dispatch(setNewMessage(newMessage)); // or addMessage if that's your action
      }
    });

    return () => {
      socket.off("onlineUsers");
      socket.off("newMessage");
    };
  }, [socket, dispatch, selectedUser]);

  return (
    <div className="flex">
      <SideBar />
      <MessageContainer />
    </div>
  );
}

export default Home;
