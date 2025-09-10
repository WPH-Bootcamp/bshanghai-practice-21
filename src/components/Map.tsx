import React, { useState } from "react";

const Map: React.FC = () => {
  // inisialisasi state sebagai map
  const [user, setuser] = useState<Map<string, string>>(new Map());

  //   menambah data ke map
  const handlerAddUser = () => {
    const newMap = new Map(user);
    newMap.set("John", "john@email.com");
    newMap.set("Jane", "jane@email.com");
    setuser(newMap); // update state
  };

  return (
    <div>
      <h1 className="text-2xl">Map as state exampe</h1>
      <button onClick={handlerAddUser}>add user</button>
      {/* iterasi disini */}
      <ul>
        {[...user.entries()].map(([key, value]) => (
          <li key={key}>
            {key} - {value}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Map;
