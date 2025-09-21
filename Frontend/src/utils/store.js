import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./userSlice"
import ConnectionsReducer from "./ConnectionSlice";


const store = configureStore({
    reducer : {
        user : userReducer,
        connection : ConnectionsReducer
    }
})


export default store