import {  createSlice } from "@reduxjs/toolkit";
const privacSlice = createSlice({
    name: 'privacy',
    initialState: false,
    reducers: {
        toggle: (state) => !state
    }
});



export const privacyActions = privacSlice.actions;

export default privacSlice;