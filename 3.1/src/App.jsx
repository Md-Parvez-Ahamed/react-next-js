import Form from "./components/Form";
import "./style.css";

const statuses = ["empty", "typing", "submitting", "error", "success"];
const App = () => {
  return (
    <div>
      {statuses.map((stataus) => (
        <Form key={stataus} stataus={stataus} />
      ))}
    </div>
  );
};

export default App;
