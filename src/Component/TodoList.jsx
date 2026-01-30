import React, { useReducer, useState } from "react";
const finishedIcon = "https://img.icons8.com/?size=32&id=cL95UuXTO0nU&format=png";
const pendingIcon = "https://img.icons8.com/?size=60&id=78597&format=png";

const initialState = [
  { id: 1, text: "Learn HTML, CSS and JavaScript", completed: true },
  { id: 2, text: "Learn React", completed: false },
];

function todoReducer(state, action) {
  switch (action.type) {
    case "ADD_TODO":
      return [
        ...state,
        {
          id: Date.now(),
          text: action.payload,
          completed: false,
        },
      ];

    case "TOGGLE_TODO":
      return state.map((todo) =>
        todo.id === action.payload
          ? { ...todo, completed: !todo.completed }
          : todo
      );

    case "REMOVE_TODO":
      return state.filter((todo) => todo.id !== action.payload);

    default:
      return state;
  }
}

export default function TodoList() {
  const [state, dispatch] = useReducer(todoReducer, initialState);
  const [inputValue, setInputValue] = useState("");

  const handleAddTodo = () => {
    if (inputValue.trim() === "") return;
    dispatch({ type: "ADD_TODO", payload: inputValue });
    setInputValue("");
  };

  return (
    <div className="container mt-5">
      <div className="card shadow-sm p-3">
        <h4 className="card-title mb-3">Todo List</h4>

        <div className="input-group mb-3">
          <input
            type="text"
            className="form-control"
            placeholder="Enter list item name"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
          <button className="btn btn-primary" onClick={handleAddTodo}>
            Add Todo Item
          </button>
        </div>

        <ul className="list-group">
          {state.map((todo) => (
            <li
              key={todo.id}
              className="list-group-item d-flex justify-content-between align-items-center"
            >
              <div
                className="d-flex align-items-center"
                onClick={() => dispatch({ type: "TOGGLE_TODO", payload: todo.id })}
                style={{ cursor: "pointer" }}
              >
                <img
                  src={todo.completed ? finishedIcon : pendingIcon}
                  alt="status"
                  width="20"
                  className="me-2"
                />
                <span
                  style={{
                    textDecoration: todo.completed ? "line-through" : "none",
                  }}
                >
                  {todo.text}
                </span>
              </div>

              <button
                className="btn btn-outline-danger btn-sm"
                onClick={() => dispatch({ type: "REMOVE_TODO", payload: todo.id })}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
