import { useState } from "react";

function ToggleMessage() {
  const [showMessage, setShowMessage] = useState(false);
  const [showList, setShowList] = useState(false);
  const [items] = useState(["Item 1", "Item 2", "Item 3"]);

  return (
    <div>
      <button onClick={() => setShowMessage(!showMessage)}>
        Toggle Message
      </button>

      {showMessage && <p>This is the message</p>}

      <button onClick={() => setShowList(!showList)}>
        Toggle List
      </button>

      {showList &&
        items.map((item, index) => (
          <p key={index}>{item}</p>
        ))}
    </div>
  );
}

export default ToggleMessage;