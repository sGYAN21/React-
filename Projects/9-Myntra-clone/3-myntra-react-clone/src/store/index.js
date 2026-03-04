import itemsSlice from "./itemsSlice";
import {configureStore} from "reduxjs/toolkit";
const myntraStore= configureStore({
    reducer:{
        item: itemsSlice.reducer
    }
})

export default myntraStore;

