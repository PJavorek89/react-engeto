import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import axios from "axios";
import { setError } from "./errorSlice";

export interface CardType {
  id: number;
  src: string;
  text: string;
}

interface CardState {
  cards: CardType[];
  status: "idle" | "loading" | "succeeded" | "failed";
}

//pocatecni stav
const initialState: CardState = { cards: [], status: "idle" };

//asyncThunk
export const fetchCards = createAsyncThunk<CardType[]>(
  "cards/fetchCards",
  async (_, { dispatch, rejectWithValue }) => {
    try {
      const response = axios.get<CardType[]>("/data/cardsData.json");
      return (await response).data;
    } catch (error: any) {
      dispatch(setError({ message: error.message, code: error.code }));
      return rejectWithValue({ message: error.message, code: error.code });
    }
  }
);

//slice
const cardSlice = createSlice({
  name: "cards",
  initialState,
  reducers: {
    addCard: (state, action: PayloadAction<CardType>) => {
      state.cards.push(action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCards.pending, (state) => {
        state.status = "loading";
      })
      .addCase(
        fetchCards.fulfilled,
        (state, action: PayloadAction<CardType[]>) => {
          state.status = "succeeded";
          state.cards = Array.isArray(action.payload) ? action.payload : [];
        }
      )
      .addCase(fetchCards.rejected, (state, _action) => {
        state.status = "failed";
      });
  },
});

export const { addCard } = cardSlice.actions;
export default cardSlice.reducer;
