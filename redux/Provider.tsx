"use client";
import { ReactNode } from 'react';
import { Provider } from "react-redux";
import ReduxStore, { Persistor } from './ReduxStore';
import { PersistGate } from 'redux-persist/integration/react';

const ReduxProvider = ({ children }: { children: ReactNode }) => {
    return (
        <Provider store={ReduxStore}>
            <PersistGate loading={null} persistor={Persistor}>
                {children}
            </PersistGate>
        </Provider>
    )
}

export default ReduxProvider;