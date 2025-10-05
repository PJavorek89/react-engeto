import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

interface ErrorType {
  message: string;
  code: number | string;
}

const initialState: ErrorType = { message: "test", code: 0 };

export const errorSlice = createSlice({
  name: "error",
  initialState,
  reducers: {
    setError: (state, action: PayloadAction<ErrorType>) => {
      state.message = action.payload.message;
      state.code = action.payload.code;
    },
    cleanError: (state) => {
      state.message = initialState.message;
      state.code = initialState.code;
    },
  },
});

export const { setError, cleanError } = errorSlice.actions;
export default errorSlice.reducer;
