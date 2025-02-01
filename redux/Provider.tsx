"use client";
import { ReactNode } from 'react';
import { Provider } from "react-redux";
import UserStore from './store';

const UserProvider = ({ children }: { children: ReactNode }) => {
    return (
        <Provider store={UserStore}>{children}</Provider>
    )
}

export default UserProvider