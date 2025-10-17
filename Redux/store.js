import { configureStore } from "@reduxjs/toolkit";
import todoReducer from "./Slicetodolist";

const store = configureStore({
  reducer: {
    todo: todoReducer,
  },
});

export default store;
