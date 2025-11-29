import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface UserState {
  name: string | null;
  email: string | null;
  isAuth: boolean;
}

const savedUser = localStorage.getItem("user");
const initialState: UserState = savedUser
  ? JSON.parse(savedUser)
  : {
      name: null,
      email: null,
      isAuth: false,
    };

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    login(state, action: PayloadAction<{ name: string; email: string }>) {
      state.name = action.payload.name;
      state.email = action.payload.email;
      state.isAuth = true;

      localStorage.setItem("user", JSON.stringify(state));
    },

    logout(state) {
      state.name = null;
      state.email = null;
      state.isAuth = false;

      localStorage.removeItem("user");
    },
  },
});

export const { login, logout } = userSlice.actions;
export default userSlice.reducer;