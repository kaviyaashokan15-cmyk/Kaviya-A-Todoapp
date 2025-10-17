import { createSlice } from "@reduxjs/toolkit";

const todoSlice = createSlice({
  name: "Todolist",
  initialState: {
    tasks: [],
  },
  reducers: {
    addTask: (state, action) => {
      state.tasks.push({ text: action.payload });
    },
    removeTask: (state, action) => {
      state.tasks.splice(action.payload, 1);
    },
  },
});

export const { addTask, removeTask } = todoSlice.actions;
export default todoSlice.reducer;