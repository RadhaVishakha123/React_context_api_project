import UserContext from "../../Context/Usercontext"
import { useState,useContext } from "react"
export default function Profile(){
    const {user}=useContext(UserContext);
    
        
        if(!user) return(<>Please Login first!</>)
            return(<>
            <div>WElcome {user.Username}</div>
            </>)
     
    
}