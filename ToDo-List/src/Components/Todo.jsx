import React, { useCallback, useEffect, useRef, useState } from "react";
import todo_icon from "../assets/todo_icon.png";
import TodoList from "./TodoList";
import js from "@eslint/js";
const Todo = () => {
  const [todolist, setTodoList] = useState(
    localStorage.getItem("todos")
      ? JSON.parse(localStorage.getItem("todos"))
      : []
  );
  const inputRef = useRef();
  //add data function
  const add = () => {
    const inputText = inputRef.current.value.trim();
    if (inputText === "") {
      return null;
    }
    const newTodo = {
      id: Date.now(),
      text: inputText,
      isComplete: false,
    };
    setTodoList([...todolist, newTodo]);
    inputRef.current.value = "";
    console.log(todolist);
  };
  //delete data function
  //   const deleteTodo = (removeId) => {
  //     setTodoList(todolist.filter((value) => value.id) !== removeId);
  //   };
  const deleteTodo = useCallback(
    (removeId) => {
      setTodoList(todolist.filter((value) => value.id !== removeId));
    },
    [todolist]
  );
  //toggle-strick line
  const toggle = (id) => {
    setTodoList(
      todolist.map((todo) =>
        todo.id === id ? { ...todo, isComplete: !todo.isComplete } : todo
      )
    );
  };
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todolist));
  }, [todolist]);
  return (
    <div className="bg-white place-self-center w-11/12 max-w-md  p-7 min-h-[550px] rounded-xl">
      {/* -------TItle-------- */}
      <div className="flex items-center mt-7 gap-2">
        <img src={todo_icon} alt="todo-icon" className="w-8" />
        <h1 className="text-3xl font-medium">To-Do List</h1>
      </div>
      {/* --------Input-Box-------- */}
      <div className="flex items-center my-7 bg-gray-300 rounded-full">
        <input
          ref={inputRef}
          className="bg-transparent border-0 outline-none flex-1 h-14 pl-6 pr-2 placeholder:text-slate-600 font-medium"
          type="text"
          placeholder="Add your task"
        />
        <button
          onClick={add}
          className="border-none rounded-full bg-blue-700 w-30 h-14 text-white text-lg cursor-pointer font-medium"
        >
          ADD +
        </button>
      </div>

      {/* --------todo-list------------ */}
      <div>
        {todolist.map((item, index) => {
          return (
            <TodoList
              key={index}
              text={item.text}
              id={item.id}
              isComplete={item.isComplete}
              deleteTodo={deleteTodo}
              toggle={toggle}
            />
          );
        })}
      </div>
    </div>
  );
};

export default Todo;
