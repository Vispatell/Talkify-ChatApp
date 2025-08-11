import { createSlice } from "@reduxjs/toolkit";
import { getMessageThunk, sendMessageThunk } from "./message.thunk";

const initialState = {
  messageLoading: false,
  messages: null,
};

export const messageSlice = createSlice({
  name: "message",
  initialState,
  reducers: {
    setNewMessage: (state, action) => {
      const oldMessages = state.messages ?? [];
      state.messages = [...oldMessages, action.payload];
    },
  },
  extraReducers: (builder) => {
    // for sending message

    builder
      .addCase(sendMessageThunk.pending, (state) => {
        state.messageLoading = true;
      })

      .addCase(sendMessageThunk.fulfilled, (state, action) => {
        state.messages = [...state.messages, action.payload];
        state.messageLoading = false;
      })

      .addCase(sendMessageThunk.rejected, (state, action) => {
        state.messageLoading = false;
      });

    // for getting message

    builder
      .addCase(getMessageThunk.pending, (state) => {
        state.messageLoading = true;
      })

      .addCase(getMessageThunk.fulfilled, (state, action) => {
        state.messages = action.payload?.messages;
        state.messageLoading = false;
      })

      .addCase(getMessageThunk.rejected, (state, action) => {
        state.messageLoading = false;
      });
  },
});

export const {setNewMessage} = messageSlice.actions;

export default messageSlice.reducer;
