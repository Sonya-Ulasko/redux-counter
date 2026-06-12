import {createSlice} from "@reduxjs/toolkit";


const counterSlice = createSlice({
    name: 'counter',
    initialState: {
        value: 0,
        startValue: 0,
        maxValue: 5,
    },
    reducers: {
        increment: (state) => {
            state.value += 1;
        },
        decrement: (state) => {
            state.value -= 1;
        },
        reset: (state) => {
            state.value = state.startValue;
        },
        setValues: (state, action) => {
            state.startValue = action.payload.startValue
            state.maxValue = action.payload.maxValue
            state.value = action.payload.startValue
        }
    }
})

export const {increment, decrement, reset, setValues} = counterSlice.actions;
export default counterSlice.reducer;