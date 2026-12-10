import { createAsyncThunk } from "@reduxjs/toolkit";
import API from "../../../services/api";

export const userLogin = createAsyncThunk(
  "auth/login",
  async ({ role, email, password }, { rejectWithValue }) => {
    try {
      const { data } = await API.post("/auth/login", { role, email, password });
      if (data?.success && data?.token) {
        localStorage.setItem("token", data.token);
        return data;
      }
      return rejectWithValue(data?.message || "Login failed");
    } catch (error) {
      if (error.response?.data?.message) {
        return rejectWithValue(error.response.data.message);
      }
      return rejectWithValue(error.message || "Login failed");
    }
  },
);

export const userRegister = createAsyncThunk(
  "auth/register",
  async (
    {
      name,
      role,
      email,
      password,
      organizationName,
      hospitalName,
      address,
      phone,
      website,
    },
    { rejectWithValue },
  ) => {
    try {
      const { data } = await API.post("/auth/register", {
        name,
        role,
        email,
        password,
        organizationName,
        hospitalName,
        address,
        phone,
        website,
      });
      if (data?.success) {
        return data;
      }
      return rejectWithValue(data?.message || "Registration failed");
    } catch (error) {
      if (error.response?.data?.message) {
        return rejectWithValue(error.response.data.message);
      }
      return rejectWithValue(error.message || "Registration failed");
    }
  },
);

export const getCurrentUser = createAsyncThunk(
  "auth/getCurrentUser",
  async (_, { rejectWithValue }) => {
    try {
      const res = await API.get("/auth/current-user");
      if (res?.data?.success) {
        return res.data;
      }
      return rejectWithValue(res?.data?.message || "Unable to fetch user");
    } catch (error) {
      if (error.response?.status === 401 || error.response?.status === 404) {
        localStorage.removeItem("token");
      }
      if (error.response?.data?.message) {
        return rejectWithValue(error.response.data.message);
      }
      return rejectWithValue(error.message || "Unable to fetch user");
    }
  },
);
