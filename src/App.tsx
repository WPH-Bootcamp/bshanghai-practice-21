/* eslint-disable @typescript-eslint/no-explicit-any */
// import { useState } from "react";
// import FetchUseeffect from "./components/FetchUseeffect";
// import FetchUseeffectDetail from "./components/FetchUseeffectDetail";
// import Map from "./components/Map";

import Form from "./components/Form";
import Form2 from "./components/Form2";
import UseReducerComponent from "./components/UseReducerComponent";
import { UserProvider } from "./context/UserContext";
import useCounter from "./hooks/useCounter";
import useFetch from "./hooks/useFetch";
import useInput from "./hooks/useInput";

function App() {
  // const [selectedUserId, setSelectedUserId] = useState(1);
  // const handlerSelectUser = (userId: number) => {
  //   setSelectedUserId(userId);
  // };
  const { count, increment, decrement, reset } = useCounter();
  const {
    value: emailValue,
    onChange: onemailChange,
    reset: resetEmail,
  } = useInput();
  const {
    value: passwordValue,
    onChange: onpasswordChange,
    reset: resetPassword,
  } = useInput();

  const { data, loading, error } = useFetch({
    url: `${import.meta.env.VITE_PUBLIC_API_URL}/users`,
    method: "GET",
  });

  return (
    <>
      <UserProvider>
        <>
          {/* <FetchUseeffect handlerSelectUser={handlerSelectUser} />
      <p>==================</p>
      <FetchUseeffectDetail userId={selectedUserId} /> */}
          {/* <Map /> */}

          {/* penggunaan useCounter */}
          <div className="flex gap-2">
            <button onClick={decrement}>-</button>
            <h1>{count}</h1>
            <button onClick={increment}>+</button>
            <button onClick={reset}>reset</button>
          </div>

          {/* penggunaan useInput */}
          <form action="">
            <input
              type="email"
              value={emailValue}
              onChange={onemailChange}
              placeholder="email"
            />
            <input
              placeholder="password"
              type="password"
              value={passwordValue}
              onChange={onpasswordChange}
            />
            <div className="flex gap-2">
              <button type="button" onClick={resetEmail}>
                reset email
              </button>
              <button type="button" onClick={resetPassword}>
                reset password
              </button>
            </div>
          </form>
          <p>===================</p>
          {/* penggunaan useFetch */}
          {loading && <h1>Loading...</h1>}
          {error && <h1>{JSON.stringify(error)}</h1>}
          <ul>
            {data.map((user: any) => (
              <li key={user.id}>
                {user.name} - {user.email}
              </li>
            ))}
          </ul>
          <p>===================</p>
          {/* form tsx */}
          <Form />
          <Form2 />
          <p>===================</p>
          {/* useReducer */}
          <UseReducerComponent />
          <p>===================</p>
        </>
      </UserProvider>
    </>
  );
}

export default App;
