import UserContext from "./Usercontext";
import { useState } from "react";
export default function UserContextProvider({children}){
    const [user,setuser]=useState();
return(
    <>
    <UserContext.Provider value={{user ,setuser}}> 
        {children}
        </UserContext.Provider>
    </>
)
}