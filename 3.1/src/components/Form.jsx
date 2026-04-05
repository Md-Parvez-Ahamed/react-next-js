import { useState } from "react";

function Form() {
  const [inputes, setInputs] = useState([
    {
      id: 1,
      name: "input",
    },
  ]);

  const handleAddInput = () => {
    const nextId = inputes[inputes.length - 1].id + 1;

    setInputs([
      ...inputes,
      {
        id: nextId,
        name: "input",
      },
    ]);
  };
  return (
    <div>
      {inputes.map((input) => (
        <>
          <input key={input} type="text" id="" name={input.name} />
          <br />
          <br />
        </>
      ))}

      <button onClick={handleAddInput}>Add Input</button>
    </div>
  );
}

export default Form;
