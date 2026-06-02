import useOnlineStatus from "../hook/useOnlineStatus";

const SaveButton = () => {
  const isOnline = useOnlineStatus();

  function handleSaveClick() {
    console.log("✅ Progress saved");
  }
  return (
    <button disabled={!isOnline} onClick={handleSaveClick}>
      {isOnline ? "SaveProgress" : "Recunnecting"}
    </button>
  );
};

export default SaveButton;
