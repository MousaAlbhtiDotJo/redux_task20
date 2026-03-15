import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  value: 0,
  totalIncrements: 0,
  totalDecrements: 0,
  history: [] 
};

export const counterSlice = createSlice({
  name: "counter",
  initialState, 
  reducers: {
    increment: (state) => {
      state.value += 1;
      state.totalIncrements += 1;
      state.history.push({ action: "Increment", value: 1 });
    },
    decrement: (state) => {
      state.value -= 1;
      state.totalDecrements += 1;
      state.history.push({ action: "Decrement", value: -1 });
    },
    reset: (state) => {
      state.value = 0;
      state.totalIncrements = 0;
      state.totalDecrements = 0;
      state.history.push({ action: "Reset", value: 0 });
    },
    incrementByAmount: (state, action) => {
      state.value += action.payload;
      state.totalIncrements += 1;
      state.history.push({ action: `Increment by ${action.payload}`, value: action.payload });
    },
    clearHistory: (state) => {
      state.history = [];
    }
  }
});

export const { increment, decrement, reset, incrementByAmount, clearHistory } = counterSlice.actions;

export default counterSlice.reducer;