//data send to profile.jsx
import { useState , useContext } from "react"
import UserContext from "../../Context/Usercontext"
export default function Login(){
    const [Username , setUsername]=useState("");
    const [Password , setPassword]=useState("");
    const {setuser}=useContext(UserContext)
    const handleSubmint=(e)=>{
        e.preventDefault();
        setuser({Username,Password});

    }
    return(
        <>
        <div className=" flex justify-center items-center h-screen">
            <div className="w-90 bg-amber-100 p-7">
                <h1 className=" text-center ">Login</h1>
                <form onSubmit={handleSubmint}>
                    <input placeholder="Username" type="text" className="w-full p-2.5 m-3 border-2 " value={Username} onChange={(e)=>setUsername(e.target.value)}></input>
                    <input placeholder="Username" type="text" className="w-full p-2.5 m-3 border-2 " value={Password} onChange={(e)=>setPassword(e.target.value)}></input>
                    <button className="w-full bg-blue-600 p-2.5">Login</button>

                </form>

            </div>

        </div>
        </>
    )
}