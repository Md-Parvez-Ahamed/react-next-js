import Form from "./components/Form";
import SaveButton from "./components/SaveButton";
import StatusBar from "./components/StatusBar";

const App = () => {
  return (
    <div>
      <StatusBar />
      <SaveButton />
      <hr />
      <Form />
    </div>
  );
};

export default App;
