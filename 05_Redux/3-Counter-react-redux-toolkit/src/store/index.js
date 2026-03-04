import { configureStore, createSlice } from "@reduxjs/toolkit";
import counterSlice from "./counter";
import privacSlice from "./privacy";

const counterStore = configureStore({
    reducer: {
        counter: counterSlice.reducer,
        privacy: privacSlice.reducer
    }
});




export default counterStore;

