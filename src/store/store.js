import { configureStore } from "@reduxjs/toolkit";
import postsReducer from "../features/posts/postsSlice.js"; // относительный путь!

export const store = configureStore({
    reducer: {
        posts: postsReducer,
    },
});

export default store;
