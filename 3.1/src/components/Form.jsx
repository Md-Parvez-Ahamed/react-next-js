const Form = ({ stataus = "empty" }) => {
  if (stataus === "success") {
    return (
      <>
        <h1>That's right!</h1>
        <hr />
      </>
    );
  }
  return (
    <div>
      <h2>City quiz</h2>
      <p>What city is located on two continents?</p>
      <form>
        <textarea disabled={stataus === "submitting"}></textarea>
        <br />
        <button disabled={stataus === "submitting" || stataus === "empty"}>
          Submit
        </button>
        {stataus === "submitting" && <p>Loading...</p>}
        {stataus === "error" && <p className="Error">There was an Error...</p>}
      </form>
      <hr />
    </div>
  );
};

export default Form;
