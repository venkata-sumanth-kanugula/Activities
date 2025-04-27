
import { createSlice } from "@reduxjs/toolkit";
import { REHYDRATE } from "redux-persist";
import { v4 as uuidv4 } from 'uuid';

export interface IUserDatabase {
    user_name: string;
    age: number | string;
    gender: "male" | "female" | "others";
    user_id?: string;
}

export interface IInitialState {
    user_database: IUserDatabase[],
}

const initialState: IInitialState = {
    user_database: [],
};

const userSlices = createSlice({
    name: "user_database",
    initialState,
    reducers: {
        createRecord: (state: IInitialState, action: {
            payload: IUserDatabase;
            type: string;
        }) => {
            state.user_database.push({
                user_name: action.payload.user_name,
                age: action.payload.age,
                gender: action.payload.gender,
                user_id: uuidv4()
            })
            return state;
        },
        deleteRecord: (state: IInitialState, action: { payload: { user_id: string } }) => {
            let index = state.user_database.findIndex((each) => each?.user_id === action.payload.user_id);
            state.user_database.splice(index, 1);
            return state;
        },
        updateReord: (state: IInitialState, action: { payload: IUserDatabase }) => {
            let index = state.user_database.findIndex((each) => each?.user_id === action.payload.user_id);
            state.user_database[index] = action.payload;
            return state;
        }
    },
    extraReducers(builder) {
        builder.addCase(REHYDRATE, (state) => {
            if (state?.user_database) {
                return state;
            } else return initialState;
        })
    },
})

export const { createRecord, deleteRecord, updateReord } = userSlices.actions;

const UserReducer = userSlices.reducer;

export default UserReducer;