import { createAsyncThunk } from "@reduxjs/toolkit";
import { axiosInstance } from "../../../utilities/axiosIns";
import toast from "react-hot-toast";

export const sendMessageThunk = createAsyncThunk(
  "message/send",
  async ({ receiverId, message }) => {
    try {
      const response = await axiosInstance.post(`/message/send/${receiverId}`, {
        message,
      });
      return response.data.responseData;
    } catch (error) {
      return rejectWithValue(error.response?.data || "Something went wrong");
    }
  },
);
export const getMessageThunk = createAsyncThunk(
  "message/get",
  async ({ otherParticipantId }) => {
    try {
      const response = await axiosInstance.get(
        `/message/get-messages/${otherParticipantId}`,
      );
      return response.data.responseData;
    } catch (error) {
      const errorMsg = error.response?.data?.message || "Something went wrong";

      return rejectWithValue(errorMsg);
    }
  },
);
