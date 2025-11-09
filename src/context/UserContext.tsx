import { createContext, useContext, useState } from 'react'
import type { ReactNode } from "react"

const UserContext: any = createContext(null)

type UserContextProviderProps = {
    children: ReactNode
};

const UserContextProvider = ({ children }: UserContextProviderProps) => {

    const [user, setUser] = useState(null)

    return (
        <UserContext.Provider value={{ user, setUser }}>
            {children}
        </UserContext.Provider>
    )
}

export const getUserContext = () => {
    const userContext: any = useContext(UserContext)
    if (!userContext) return
    return userContext
}


export default UserContextProvider