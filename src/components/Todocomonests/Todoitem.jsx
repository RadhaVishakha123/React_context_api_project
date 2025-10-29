import { useState } from "react";
import { useTodo } from "../../Context/TodoContext"
export default function Todoitem({todo}){
    const {Edittodo,Removetodo,Togglecomplete}=useTodo();
    const [todomsg,settodomsg]=useState(todo.todo);
    const [iseditable,seteditable]=useState(false);
function togglecompleted(){
    Togglecomplete(todo.id)
    seteditable(false)

}
function updatetodo(){
Edittodo({ ...todo, todo: todomsg }, todo.id);

}
    return(
        <>
        <div className={`${todo.completed?"bg-gray-400":"bg-amber-200"} justify-between w-full p-2 rounded `}>
            <input type="checkbox" checked={todo.completed} onChange={togglecompleted}></input>
            <input type="text" value={todomsg} onChange={(e)=>settodomsg(e.target.value)} readOnly={!iseditable} 
            className={`bg-amber-400 w-70 border-2 p-1 m-1 rounded-lg text-black ${iseditable?"border-2":"border-transparent"} ${todo.completed?"line-through":""}`}></input>
<button className=" border w-20 border-emerald-500 bg-emerald-500 p-1 m-1 rounded-xl " onClick={()=>{if(todo.completed)return;
    if (iseditable) {
      updatetodo();
      seteditable(false); // ✅ after saving, go back to Edit mode
    } else {
      seteditable(true); // ✅ enable edit mode
    }
} } disabled={todo.completed}>{iseditable?"save":"Edit"}</button>
<button className=" border w-20 border-red-600 bg-red-400 p-1 m-1 rounded-xl" onClick={()=>Removetodo(todo.id)}>delete</button>
        </div>
        </>
    )
}