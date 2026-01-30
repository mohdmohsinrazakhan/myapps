import React, { useReducer, useState, useEffect } from "react";
import { Container, Button, Form, ListGroup } from "react-bootstrap";
import { todoReducer } from "./todoReducer";

const TodoApp = () => {
  const [todos, dispatch] = useReducer(todoReducer, []);
  const [input, setInput] = useState("");
  const [editId, setEditId] = useState(null);

  // 🔹 Load todos from localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("todos"));
    if (saved) {
      dispatch({ type: "SET_TODOS", payload: saved });
    }
  }, []);

  // 🔹 Save todos to localStorage
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const handleAdd = () => {
    if (!input.trim()) return;

    if (editId) {
      dispatch({
        type: "EDIT_TODO",
        payload: { id: editId, text: input },
      });
      setEditId(null);
    } else {
      dispatch({ type: "ADD_TODO", payload: input });
    }
    setInput("");
  };

  return (
    <Container className="mt-4">
      <h3 className="text-center mb-3">📝 Todo App</h3>

      <Form className="d-flex mb-3">
        <Form.Control
          value={input}
          placeholder="Add your task..."
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleAdd()}
        />
        <Button className="ms-2" onClick={handleAdd}>
          {editId ? "Update" : "Add"}
        </Button>
      </Form>

      <ListGroup>
        {todos.map(todo => (
          <ListGroup.Item
            key={todo.id}
            className="d-flex justify-content-between align-items-center"
            variant={todo.completed ? "success" : ""}
          >
            <span
              style={{
                cursor: "pointer",
                textDecoration: todo.completed ? "line-through" : "none",
              }}
              onClick={() =>
                dispatch({ type: "TOGGLE_TODO", payload: todo.id })
              }
            >
              {todo.text}
            </span>

            <div>
              <Button
                size="sm"
                variant="warning"
                className="me-2"
                onClick={() => {
                  setInput(todo.text);
                  setEditId(todo.id);
                }}
              >
                Edit
              </Button>

              <Button
                size="sm"
                variant="danger"
                onClick={() =>
                  dispatch({ type: "DELETE_TODO", payload: todo.id })
                }
              >
                Delete
              </Button>
            </div>
          </ListGroup.Item>
        ))}
      </ListGroup>
    </Container>
  );
};

export default TodoApp;
