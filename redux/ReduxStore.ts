import { combineReducers, configureStore } from "@reduxjs/toolkit";
import UserReducer from "../components/challenges/challenge23/reducers";
import { persistReducer, persistStore } from "redux-persist";
import { FLUSH, PAUSE, PERSIST, PURGE, REGISTER, REHYDRATE } from "redux-persist/es/constants"
import SessionStorage from "redux-persist/lib/storage/session";

const persistConfig = { key: "root", storage: SessionStorage };

const PersistedReducer = persistReducer(persistConfig, combineReducers({ user_database: UserReducer }));

const ReduxStore = configureStore({
    reducer: PersistedReducer,
    middleware: (getDefaultMiddleWare) => {
        return getDefaultMiddleWare({
            serializableCheck: {
                ignoreActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER] as any
            }
        })
    }
})

export type RootState = ReturnType<typeof ReduxStore.getState>;
export type AppDispatch = typeof ReduxStore.dispatch;

export const Persistor = persistStore(ReduxStore)

export default ReduxStore;