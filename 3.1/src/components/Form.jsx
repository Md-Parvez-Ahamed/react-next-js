import { useState } from "react";

const Form = () => {
  const [firsName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");

  const handelFirstName = (e) => {
    e.preventDefault();
    setFirstName(e.target.value);
  };

  const hadelLastName = (e) => {
    e.preventDefault();
    setLastName(e.target.value);
  };

  const fullName = firsName + "" + lastName;
  return (
    <div>
      <h2>Let’s check you in</h2>
      <label htmlFor="">First Name</label>
      <input
        type="text"
        name="firstName"
        id=""
        value={firsName}
        onChange={handelFirstName}
        placeholder="Enter Your First Name"
      />
      <br />
      <br />
      <label htmlFor="">Last Name</label>
      <input
        type="text"
        name="lastName"
        id=""
        value={lastName}
        onChange={hadelLastName}
        placeholder="Enter Your Last Name"
      />
      <p>
        {" "}
        Your ticket will be issued to: <b>{fullName}</b>
      </p>
    </div>
  );
};

export default Form;
