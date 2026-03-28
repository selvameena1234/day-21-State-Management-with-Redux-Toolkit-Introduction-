import React, { useState } from "react";
import { configureStore, createSlice } from "@reduxjs/toolkit";
import { Provider, useDispatch, useSelector } from "react-redux";

/* =========================
   Counter Slice
========================= */
const counterSlice = createSlice({
  name: "counter",
  initialState: { value: 0 },
  reducers: {
    increment: (state) => { state.value += 1; },
    decrement: (state) => { state.value -= 1; }
  }
});

/* =========================
   Theme Slice
========================= */
const themeSlice = createSlice({
  name: "theme",
  initialState: { dark: false },
  reducers: {
    toggleTheme: (state) => {
      state.dark = !state.dark;
    }
  }
});

/* =========================
   Todo Slice
========================= */
const todoSlice = createSlice({
  name: "todos",
  initialState: { list: [] },
  reducers: {
    addTodo: (state, action) => {
      state.list.push(action.payload);
    },
    removeTodo: (state, action) => {
      state.list.splice(action.payload, 1);
    }
  }
});

/* =========================
   Login Slice
========================= */
const loginSlice = createSlice({
  name: "login",
  initialState: { isLoggedIn: false },
  reducers: {
    toggleLogin: (state) => {
      state.isLoggedIn = !state.isLoggedIn;
    }
  }
});

/* =========================
   Store
========================= */
const store = configureStore({
  reducer: {
    counter: counterSlice.reducer,
    theme: themeSlice.reducer,
    todos: todoSlice.reducer,
    login: loginSlice.reducer
  }
});

/* =========================
   Main Component
========================= */
function App() {
  const dispatch = useDispatch();

  const count = useSelector((state) => state.counter.value);
  const dark = useSelector((state) => state.theme.dark);
  const todos = useSelector((state) => state.todos.list);
  const isLoggedIn = useSelector((state) => state.login.isLoggedIn);

  const [todoInput, setTodoInput] = useState("");

  const style = {
    background: dark ? "#222" : "#fff",
    color: dark ? "#fff" : "#000",
    minHeight: "100vh",
    padding: "20px"
  };

  return (
    <div style={style}>
      <h2>Redux Toolkit Mini Apps</h2>

      {/* 1. Counter */}
      <h3>Counter: {count}</h3>
      <button onClick={() => dispatch(counterSlice.actions.increment())}>+</button>
      <button onClick={() => dispatch(counterSlice.actions.decrement())}>-</button>

      <hr />

      {/* 2. Theme Toggle */}
      <h3>Theme: {dark ? "Dark" : "Light"}</h3>
      <button onClick={() => dispatch(themeSlice.actions.toggleTheme())}>
        Toggle Theme
      </button>

      <hr />

      {/* 3. Todo App */}
      <h3>Todo App</h3>
      <input
        value={todoInput}
        onChange={(e) => setTodoInput(e.target.value)}
      />
      <button onClick={() => {
        if (todoInput.trim() !== "") {
          dispatch(todoSlice.actions.addTodo(todoInput));
          setTodoInput("");
        }
      }}>
        Add Todo
      </button>

      <ul>
        {todos.map((todo, index) => (
          <li key={index}>
            {todo}
            <button onClick={() =>
              dispatch(todoSlice.actions.removeTodo(index))
            }>
              ❌
            </button>
          </li>
        ))}
      </ul>

      <hr />

      {/* 4. Login Toggle */}
      <h3>{isLoggedIn ? "Welcome, User" : "Please log in"}</h3>
      <button onClick={() => dispatch(loginSlice.actions.toggleLogin())}>
        {isLoggedIn ? "Logout" : "Login"}
      </button>
    </div>
  );
}

/* =========================
   Render
========================= */
export default function Root() {
  return (
    <Provider store={store}>
      <App />
    </Provider>
  );
}