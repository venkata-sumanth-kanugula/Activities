import { configureStore } from "@reduxjs/toolkit";
import UserReducer from "../components/challenges/day23/reducers";

const UserStore = configureStore({
    reducer: {
        user_database: UserReducer,
    }
})

export default UserStore;

export type RootState = ReturnType<typeof UserStore.getState>;
export type AppDispatch = typeof UserStore.dispatch;