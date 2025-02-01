

import UserProvider from '@/redux/Provider'
import { ReactNode } from 'react'

function Day23Layout({ children }: { children: ReactNode }) {
    return (
        <main>
            <UserProvider>
                {children}
            </UserProvider>
        </main>
    )
}

export default Day23Layout