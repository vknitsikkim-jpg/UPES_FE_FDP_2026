import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./slices/userslice"
//creat store
const store = configureStore({
    reducer: {
        user: userReducer,
        devTools : true

    }
});
export default store;