// import React from 'react'

// const ToDo = () => {
//   return (
//     <div>
//         <div class="Card mt-6">
//             <div class="Card -body"></div>
//                 <h3>ToDo List</h3>
//                 <div class="input-group mb-3"></div>
//                     <input type="text" 
//                     class="form-control"
//                     placeholder="Add your new task"//nsx
//                     aria-label="Recipient 's username"
//                     aria-describedby="button-addon2"
//                     />
//                     <button
//                         class="btn btn-outline-primary"
//                         type="button"
//                         id="button-addon2"
//                         >
//                             ADD TODO ITEM
//                         </button>
//                         <div class="list-group-list-group-flush">
//                             <div class='d-flex align-items-center justify-content-around'></div>
//                             <li class="list-group-item border-0"><img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6SGvshARHJ5GYSH_Kig8-cYNw5rO3nWn7mA&s" alt="" /></li>
//                             <button class='btn btn-outline-danger'></button>
//                         </div>






//         </div>
      
//     </div>
//   )
// }

// export default ToDo

import React, { useReducer, useState } from "react";

// Reducer function
const todoReducer = (state, action) => {
  switch (action.type) {
    case "ADD_TODO":
      if (!action.payload.trim()) return state;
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

    case "DELETE_TODO":
      return state.filter((todo) => todo.id !== action.payload);

    default:
      return state;
  }
};

const TodoApp = () => {
  const [todos, dispatch] = useReducer(todoReducer, []);
  const [input, setInput] = useState("");

  const handleAdd = () => {
    dispatch({ type: "ADD_TODO", payload: input });
    setInput("");
  };

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">📝 Todo List (useReducer + Bootstrap)</h2>

      {/* Input Box */}
      <div className="input-group mb-3">
        <input
          type="text"
          className="form-control"
          placeholder="Add a task..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button className="btn btn-primary" onClick={handleAdd}>
          Add
        </button>
      </div>

      {/* Todo List */}
      <ul className="list-group">
        {todos.map((todo) => (
          <li
            key={todo.id}
            className="list-group-item d-flex justify-content-between align-items-center"
          >
            <span
              onClick={() => dispatch({ type: "TOGGLE_TODO", payload: todo.id })}
              style={{
                cursor: "pointer",
                textDecoration: todo.completed ? "line-through" : "none",
                color: todo.completed ? "gray" : "black",
              }}
            >
              {todo.text}
            </span>

            <button
              className="btn btn-danger btn-sm"
              onClick={() => dispatch({ type: "DELETE_TODO", payload: todo.id })}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TodoApp;
