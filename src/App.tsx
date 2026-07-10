import { useState, useEffect } from "react";
import TodoItem from "./components/TodoItem";
import TodoInput from "./components/TodoInput";
import FilterButtons from "./components/FilterButtons";
import type { Todo } from "./types/Todo";
import type { Filter } from "./types/Filter";
import "./App.css";

export default function App() {
  const [text, setText] = useState("");
  const [todos, setTodos] = useState<Todo[]>(() => {
    const saveTodos = localStorage.getItem("todos");
    return(JSON.parse(saveTodos || "[]"));
  });
  const [filter, setFilter] = useState<Filter>("all");
  const [search, setSearch] = useState<string>("");

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = () => {
    if(text.trim() === ""){
          return;
        }

        const newTodo: Todo = {
          id: Date.now(),
          text: text.trim(),
          completed: false
        };
        const newTodos = [...todos, newTodo];
        setTodos(newTodos);
        setText("");
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const toggleTodo = (id: number) => {
    const newTodos = todos.map((todo) => {
      if(todo.id !== id){
        return todo;
      }

      return {
        ...todo,
        completed: !todo.completed
      };
    });

    setTodos(newTodos);
  };

  const filteredTodos = (() => {
    let result = todos;
    if(filter === "active"){
      result = result.filter((todo) => !todo.completed);
    }
    if(filter === "completed"){
      result = result.filter((todo) => todo.completed);
    }

    if(search !== ""){
      result = result.filter((todo) => 
        todo.text.toLowerCase().includes(search.toLowerCase())
      );
    }

    return result;

  })();

  const editTodo = (id: number, text: string) => {
    const newTodos = todos.map((todo) => {
      if(todo.id !== id) {
        return todo;
      }
      return {
        ...todo,
        text: text
      };
    });

    setTodos(newTodos);
  }

  const deleteCompletedTodos = () => {
    setTodos(
      todos.filter((todo) => !todo.completed)
    );
  };

  const remainingCount = todos.filter((todo) => !todo.completed).length;

  return (
    <div className="container">
      <h1 className="title">Todoアプリ</h1>
      <TodoInput
        text={text}
        setText={setText}
        addTodo={addTodo}
      />

      <FilterButtons
        filter={filter}
        setFilter={setFilter}  
      />

      <p className="ramaining-count">残り{remainingCount}件</p>

      <input 
          className="search-input"
          type="text" 
          placeholder="Todoを検索"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
      />

      <ul className="todo-list">
        {
          filteredTodos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onDelete={() => deleteTodo(todo.id)}
              onCheck={() => toggleTodo(todo.id)}
              onEdit={editTodo}
            />
          ))
        }
      </ul>

      <button className="todo-completed" onClick={deleteCompletedTodos}>完了済みを削除</button>

    </div>
  );
}