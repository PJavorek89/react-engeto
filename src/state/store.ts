import { configureStore } from "@reduxjs/toolkit";
import cardReducer from "./Slice/CardSlice";
import errorReducer from "./Slice/errorSlice";

export const store = configureStore({
  reducer: {
    card: cardReducer,
    error: errorReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
