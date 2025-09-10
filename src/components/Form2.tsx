import React, {
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";

const ControlledForm: React.FC = () => {
  const [name, setName] = useState("");

  // event handler untuk menangani perubahan pada input
  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value); //mengatur nilai state berdasarkan input user
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log(`Name: ${name}`);
  };

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="name">name</label>
      <input
        type="text"
        value={name} //nilai input dikontrol oleh state name
        onChange={handleInputChange}
      />
    </form>
  );
};

const UncontrolledComponent: React.FC = () => {
  const nameInputRef = useRef<HTMLInputElement>(null);
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const name = nameInputRef.current?.value;
    console.log(`Name: ${name}`);
  };

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="name">name</label>
      <input type="text" ref={nameInputRef} />
      <button type="submit">submit</button>
    </form>
  );
};

const Form2 = () => {
  return (
    <div>
      <ControlledForm />
      <UncontrolledComponent />
    </div>
  );
};

export default Form2;
