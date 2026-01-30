export const todoReducer = (state, action) => {
  switch (action.type) {
    case "ADD_TODO":
      if (!action.payload?.trim()) return state;
      return [
        ...state,
        {
          id: crypto.randomUUID(),
          text: action.payload,
          completed: false,
        },
      ];

    case "TOGGLE_TODO":
      return state.map(todo =>
        todo.id === action.payload
          ? { ...todo, completed: !todo.completed }
          : todo
      );

    case "DELETE_TODO":
      return state.filter(todo => todo.id !== action.payload);

    case "EDIT_TODO":
      return state.map(todo =>
        todo.id === action.payload.id
          ? { ...todo, text: action.payload.text }
          : todo
      );

    case "SET_TODOS":
      return action.payload;

    default:
      return state;
  }
};
