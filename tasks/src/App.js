import React, { useState } from "react";
import { configureStore, createSlice } from "@reduxjs/toolkit";
import { Provider, useSelector, useDispatch } from "react-redux";

/* =========================
   Counter Slice (Task 1–5,10)
========================= */
const counterSlice = createSlice({
  name: "counter",
  initialState: {
    value: 0,
    history: []
  },
  reducers: {
    increment: (state) => {
      state.value += 1;
      state.history.unshift(state.value);
      state.history = state.history.slice(0, 5);
    },
    decrement: (state) => {
      state.value -= 1;
      state.history.unshift(state.value);
      state.history = state.history.slice(0, 5);
    },
    reset: (state) => {
      state.value = 0;
      state.history = [];
    },
    incrementByAmount: (state, action) => {
      state.value += Number(action.payload);
      state.history.unshift(state.value);
      state.history = state.history.slice(0, 5);
    },
    incrementIfOdd: (state) => {
      if (state.value % 2 !== 0) {
        state.value += 1;
        state.history.unshift(state.value);
        state.history = state.history.slice(0, 5);
      }
    }
  }
});

/* =========================
   Second Counter (Task 6)
========================= */
const counter2Slice = createSlice({
  name: "counter2",
  initialState: { value: 0 },
  reducers: {
    inc2: (state) => { state.value += 1; },
    dec2: (state) => { state.value -= 1; }
  }
});

/* =========================
   Theme Slice (Task 8)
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
   User Slice (Task 9)
========================= */
const userSlice = createSlice({
  name: "user",
  initialState: { name: "" },
  reducers: {
    setName: (state, action) => {
      state.name = action.payload;
    }
  }
});

/* =========================
   Store (Task 12)
========================= */
const store = configureStore({
  reducer: {
    counter: counterSlice.reducer,
    counter2: counter2Slice.reducer,
    theme: themeSlice.reducer,
    user: userSlice.reducer
  }
});

/* =========================
   Component
========================= */
function App() {
  const dispatch = useDispatch();

  const count = useSelector((state) => state.counter.value);
  const history = useSelector((state) => state.counter.history);
  const count2 = useSelector((state) => state.counter2.value);
  const dark = useSelector((state) => state.theme.dark);
  const username = useSelector((state) => state.user.name);

  const [input, setInput] = useState("");
  const [nameInput, setNameInput] = useState("");

  const style = {
    background: dark ? "#222" : "#fff",
    color: dark ? "#fff" : "#000",
    minHeight: "100vh",
    padding: "20px"
  };

  return (
    <div style={style}>

      {/* Task 1,2,5 */}
      <h3>Counter: {count}</h3>
      <button disabled={count >= 10}
        onClick={() => dispatch(counterSlice.actions.increment())}>+</button>

      <button disabled={count <= 0}
        onClick={() => dispatch(counterSlice.actions.decrement())}>-</button>

      <button onClick={() => dispatch(counterSlice.actions.reset())}>
        Reset
      </button>

      {/* Task 3 */}
      <br /><br />
      <input
        type="number"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button onClick={() =>
        dispatch(counterSlice.actions.incrementByAmount(input))
      }>
        Increment By Amount
      </button>

      {/* Task 4 */}
      <br /><br />
      <button onClick={() =>
        dispatch(counterSlice.actions.incrementIfOdd())
      }>
        Increment If Odd
      </button>

      {/* Task 10 */}
      <h4>Last 5 History:</h4>
      <ul>
        {history.map((h, i) => <li key={i}>{h}</li>)}
      </ul>

      {/* Task 6 */}
      <h3>Second Counter: {count2}</h3>
      <button onClick={() => dispatch(counter2Slice.actions.inc2())}>+</button>
      <button onClick={() => dispatch(counter2Slice.actions.dec2())}>-</button>

      {/* Task 8 */}
      <br /><br />
      <button onClick={() => dispatch(themeSlice.actions.toggleTheme())}>
        Toggle Theme
      </button>

      {/* Task 9 */}
      <h3>Username: {username}</h3>
      <input
        value={nameInput}
        onChange={(e) => setNameInput(e.target.value)}
      />
      <button onClick={() =>
        dispatch(userSlice.actions.setName(nameInput))
      }>
        Set Username
      </button>

      {/* Task 7 */}
      <p>👉 Open Chrome Redux DevTools to inspect actions</p>
    </div>
  );
}

/* =========================
   Render App
========================= */
export default function Root() {
  return (
    <Provider store={store}>
      <App />
    </Provider>
  );
}

/* =========================
   Task 13: Unit Test Example
========================= */

// Example (use in separate test file normally)
const testState = { value: 0, history: [] };
const newState = counterSlice.reducer(
  testState,
  counterSlice.actions.increment()
);
console.log("Test Increment:", newState.value === 1);