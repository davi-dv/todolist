import { useEffect, useState } from "react";
import TodoContext from "./TodoContext";

const TODOS = "todos";

export function TodoProvider({ children }) {
  const savedTodos = localStorage.getItem(TODOS);

  const [showDialog, setShowDialog] = useState(false);
  const [todos, setTodos] = useState(savedTodos ? JSON.parse(savedTodos) : []);
  const [selectedTodo, setSelectedTodo] = useState();

  useEffect(() => {
    localStorage.setItem(TODOS, JSON.stringify(todos));
  }, [todos]);

  function addTodo(formData) {
    const description = formData.get("description");
    setTodos((prevState) => {
      const newTodo = {
        id: prevState.length + 1,
        description,
        completed: false,
        createdAt: new Date().toISOString(),
      };
      return [...prevState, newTodo];
    });
  }

  function toggleTodoComplete(todo) {
    setTodos((prevState) => {
      return prevState.map((item) => {
        if (item.id === todo.id) {
          return {
            ...item,
            completed: !item.completed,
          };
        }
        return item;
      });
    });
  }

  function editTodo(formData) {
    setTodos((prevState) => {
      return prevState.map((item) => {
        if (item.id === selectedTodo.id) {
          return {
            ...item,
            description: formData.get("description"),
          };
        }
        return item;
      });
    });
  }

  function removeTodo(todo) {
    setTodos((prevState) => {
      return prevState.filter((item) => item.id !== todo.id);
    });
  }

  function openFormTodoDialog(todo) {
    if (todo) {
      setSelectedTodo(todo);
    }
    setShowDialog(true);
  }

  function closeFormTodoDialog() {
    setShowDialog(false);
    setSelectedTodo(null);
  }

  function openDialogEdit(todo) {
    openFormTodoDialog(todo);
  }

  return (
    <TodoContext
      value={{
        todos,
        addTodo,
        removeTodo,
        toggleTodoComplete,
        showDialog,
        openFormTodoDialog,
        closeFormTodoDialog,
        openDialogEdit,
        selectedTodo,
        editTodo,
      }}
    >
      {children}
    </TodoContext>
  );
}
