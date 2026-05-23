import { useEffect, useRef } from "react";

const Dialogue = () => {
  const myRef = useRef(null);
  useEffect(() => {
    const dialog = myRef.current;
    dialog.showModal();

    return () => dialog.close();
  });
  return (
    <div>
      <dialog ref={myRef}>This is an open dialog windo</dialog>
    </div>
  );
};

export default Dialogue;
