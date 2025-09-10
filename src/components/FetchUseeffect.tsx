/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useState, useEffect } from "react";
import type { UserDataInterface } from "../interfaces/User.interface";

interface FetchProps {
  handlerSelectUser: (userId: number) => void;
}

const FetchUseeffect: React.FC<FetchProps> = ({ handlerSelectUser }) => {
  const [users, setUsers] = useState<UserDataInterface[]>([]); //data
  const [loading, setLoading] = useState<boolean>(false); // keadaan loading
  const [error, setError] = useState<Error | null | unknown>(null); // error

  useEffect(() => {
    // call API
    const fetchUserData = async () => {
      try {
        setLoading(true);

        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users"
        );
        if (!response.ok) throw new Error("Error!");
        const data = await response.json();
        setUsers(data);
      } catch (error: Error | unknown) {
        setError(error);
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, []);

  if (loading) return <>loading...</>;

  return (
    <div>
      <ul>
        {users.map((user: UserDataInterface) => (
          <li
            key={user.id}
            onClick={() => handlerSelectUser(user.id)}
            className="cursor-pointer"
          >
            {user.name}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default FetchUseeffect;
