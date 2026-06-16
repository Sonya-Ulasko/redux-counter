import { configureStore } from '@reduxjs/toolkit'
import counterReducer from './counterSlice'


export const store = configureStore({
    reducer : {
        counterReducer,
    }
})

// типы чтоб не ругался
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch