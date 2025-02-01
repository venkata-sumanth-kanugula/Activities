import { combineReducers, configureStore } from "@reduxjs/toolkit";
import UserReducer from "../components/challenges/day23/reducers";
import { persistReducer, persistStore } from "redux-persist"
import SessionStorage from "redux-persist/lib/storage/session";

const persistConfig = { key: "root", storage: SessionStorage };

const PersistedReducer = persistReducer(persistConfig, combineReducers({ user_database: UserReducer }));

const ReduxStore = configureStore({
    reducer: PersistedReducer
})

export type RootState = ReturnType<typeof ReduxStore.getState>;
export type AppDispatch = typeof ReduxStore.dispatch;

export const Persistor = persistStore(ReduxStore)

export default ReduxStore;