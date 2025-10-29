import { useEffect, useState } from "react";
import { TodoContext, TodoProvider, useTodo } from "./Context/TodoContext";
import Todoform from "./components/Todocomonests/Todoform";
import Todoitem from "./components/Todocomonests/Todoitem";
export default function Todoapp() {
  const [Todos, setTodos] = useState(()=>{
    return JSON.parse(localStorage.getItem("Todos")) || [];
  });
  const Addtodo = (todo) => {
    setTodos((pre) => [{ id: Date.now(), ...todo }, ...pre]);
  };
  const Edittodo = (todo, id) => {
    setTodos((pre) =>
      pre.map((pretodo) => (pretodo.id === id ? todo : pretodo))
    );
  };
  const Removetodo = (id) => {
    setTodos((pre) => pre.filter((pretodo) => pretodo.id !== id));
  };
  const Togglecomplete = (id) => {
    setTodos((pre) =>
      pre.map((pretodo) =>
        pretodo.id === id
          ? { ...pretodo, completed: !pretodo.completed }
          : pretodo
      )
    );
  };
  //     A useEffect(() => {...}, []) runs only once, when the component mounts —
  // not on re-render.
  // useEffect(() => {
  //   const Todos = JSON.parse(localStorage.getItem("Todos"));
  //   setTodos(Todos);
  // }, []);
  useEffect(() => {
    localStorage.setItem("Todos", JSON.stringify(Todos));
  }, [Todos]);

  return (
    <>
      <div className="flex justify-center h-screen">
        <div className=" w-150">
          
        <TodoProvider
          value={{ Todos, Addtodo, Edittodo, Removetodo, Togglecomplete }}
        >
          <div className=" w-full bg-amber-100 mb-5 p-1 rounded-2xl"> 
          <Todoform />
          </div>
          <div className="  w-full bg-amber-100  mt-6 p-6 rounded-2xl">
          {Todos.map((todo) => (
            <div key={todo.id} className=" w-full bg-amber-100 mt-1 rounded-lg bg">
              <Todoitem todo={todo} />
            </div>
          ))}
          </div>
        </TodoProvider>
        </div>
      </div>
    </>
  );
}
