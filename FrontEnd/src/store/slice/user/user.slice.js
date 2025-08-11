import { createSlice } from "@reduxjs/toolkit";
import {
  getOtherUsersThunk,
  getProfileThunk,
  loginUserThunk,
  logoutUserThunk,
  registerUserThunk,
} from "./user.thunk";
import toast from "react-hot-toast";

const initialState = {
  isAuthenticated: false,
  user: null,
  otherUsers: null,
  selectedUser: JSON.parse(localStorage.getItem("selectedUser")) || null,
  filteredUsers: null,
  loading: false,
};

export const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    // Select user

    setSelectedUser: (state, action) => {
      localStorage.setItem("selectedUser", JSON.stringify(action.payload));
      state.selectedUser = action.payload;
    },

    // setFilteredUsers

    setfilteredUsers: (state, action) => {
      state.filteredUsers = action.payload;
    },
  },
  extraReducers: (builder) => {
    // Signin

    builder
      .addCase(loginUserThunk.pending, (state) => {
        state.loading = true;
      })

      .addCase(loginUserThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.isAuthenticated = true;
        state.user = action.payload.user;
        toast.success("Login Successful");
      })

      .addCase(loginUserThunk.rejected, (state, action) => {
        state.loading = false;
        state.isAuthenticated = false;
        state.user = null;
        toast.error(action.payload);
      });

    // Signup

    builder
      .addCase(registerUserThunk.pending, (state) => {
        state.loading = true;
      })

      .addCase(registerUserThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.isAuthenticated = true;
        state.user = action.payload.user;
        toast.success("Account crated successfully..!");
      })

      .addCase(registerUserThunk.rejected, (state, action) => {
        state.loading = false;
        state.isAuthenticated = false;
        state.user = null;
        toast.error(action.payload);
      });

    // Logout

    builder
      .addCase(logoutUserThunk.pending, (state) => {
        state.loading = true;
      })
      .addCase(logoutUserThunk.fulfilled, (state) => {
        localStorage.clear();
        state.loading = false;
        state.user = null;
        state.selectedUser = null;
        state.otherUsers = null;
        state.isAuthenticated = false;
        toast.success("Logout Successful");
      })
      .addCase(logoutUserThunk.rejected, (state, action) => {
        state.loading = false;
        toast.error(action.payload);
      });

    // Get Profile

    builder
      .addCase(getProfileThunk.pending, (state) => {
        state.loading = true;
      })
      .addCase(getProfileThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.isAuthenticated = true;
      })
      .addCase(getProfileThunk.rejected, (state, action) => {
        state.loading = false;
        state.user = null;
        state.isAuthenticated = false;
      });

    // get other's profiles

    builder
      .addCase(getOtherUsersThunk.pending, (state) => {
        state.loading = true;
      })
      .addCase(getOtherUsersThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.otherUsers = action.payload;
      })
      .addCase(getOtherUsersThunk.rejected, (state, action) => {
        state.loading = false;
      });
  },
});

export const { setSelectedUser, setfilteredUsers } = userSlice.actions;

export default userSlice.reducer;
