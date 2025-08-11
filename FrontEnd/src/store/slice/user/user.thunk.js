import { createAsyncThunk } from "@reduxjs/toolkit";
import { axiosInstance } from "../../../utilities/axiosIns";

export const loginUserThunk = createAsyncThunk(
  "user/login",
  async (loginData, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post("/user/login", loginData);
      return response.data.responseData;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Login failed");
    }
  },
);

export const registerUserThunk = createAsyncThunk(
  "user/register",
  async (formData, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.post("/user/register", formData);
      return data.responseData;
    } catch (err) {
      return rejectWithValue(
        err?.response?.data?.message || "Registration failed",
      );
    }
  },
);

export const logoutUserThunk = createAsyncThunk(
  "user/logout",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.post("/user/logout");
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Logout failed");
    }
  },
);

export const getProfileThunk = createAsyncThunk(
  "user/getProfile",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get("/user/get-profile");
      return res.data.responseData;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch profile",
      );
    }
  },
);

export const getOtherUsersThunk = createAsyncThunk(
  "user/getOtherUsers",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get("/user/get-other-users");
      return res.data.responseData; 
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch other users",
      );
    }
  },
);
