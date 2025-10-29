import { useState } from "react"
import { useTodo } from "../../Context/TodoContext"
export default function Todoform(){
    const[todo ,settodo]=useState("");
    const {Addtodo}=useTodo()
    function TodoSubmit(){
        Addtodo({todo:todo,completed:false})
        settodo("")
    }
    return(
        <>
        <div className="w-full">
            <input type="text" placeholder="Enter Task" value={todo} onChange={(e)=>settodo(e.target.value)} className=" border border-gray-400  w-70 rounded-2xl p-1.5 mr-7"></input>
            <button className="border-2 border-amber-100 bg-amber-400 rounded-2xl p-1.5 w-20 " onClick={TodoSubmit}>submit</button>
        </div>
        </>
    )
}