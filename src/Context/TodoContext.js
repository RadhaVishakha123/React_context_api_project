import { createContext ,useContext } from "react"
export const TodoContext=createContext({
    Todos:[{
        id:1,
        todo:"todo msg",
        completed:false
    }],
    Addtodo:(todo)=>{},
    Edittodo:(id,todo)=>{},
    Removetodo:(id)=>{},
    Togglecomplete:(id)=>{}
});

//wrap 
export const TodoProvider=TodoContext.Provider;

//custome hook , for take the data from context container
export function useTodo(){
    return(useContext(TodoContext))
}