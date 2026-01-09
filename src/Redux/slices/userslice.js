import { createSlice } from "@reduxjs/toolkit";
//create intail state
const initialState = {
    user: {
        name: " vivek Kumar",
        email: "vknitsikkim@gmail.com"
    }

}

const userSlice = createSlice({
    name: "user",
    initialState,
    reducers : {
        //action name
        updateuser :(state, action) => {
            state.user = action.payload;
        }

    }
})
export const {updateuser} = userSlice.actions;
export default userSlice.reducer;