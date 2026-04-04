import { useState } from "react";

function submittingForm(answer) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (answer.toLowerCase() === "dhaka") {
        resolve();
      } else {
        reject(new Error("Good guess but a wrong answer. Try again!"));
      }
    }, 3000);
  });
}

const Form = () => {
  const [answer, setAnswer] = useState("");
  const [error, setError] = useState(null);

  const [status, setStatus] = useState("typing");

  if (status === "success") return <h1>That's right!</h1>;

  const handleChange = (e) => {
    setError(null);
    setAnswer(e.target.value);
  };
  const handeleSubmit = async (e) => {
    e.preventDefault();
    setStatus("submiting");
    try {
      await submittingForm(answer);
      setStatus("success");
    } catch (err) {
      setStatus("typing");
      setError(err.message);
    }
  };
  return (
    <div>
      <h2>City quiz</h2>
      <p>What city is located on two continents?</p>
      <form onSubmit={handeleSubmit}>
        <textarea
          value={answer}
          onChange={handleChange}
          disabled={status === "submitting"}
        ></textarea>
        <br />
        <button disabled={answer === "" || status === "submitting"}>
          Submit
        </button>
        {status === "submitting" && <p>Loading...</p>}
        {error && <p className="Error">There was an Error... {error}</p>}
      </form>
      <hr />
    </div>
  );
};

export default Form;
