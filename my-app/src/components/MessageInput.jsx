import useCharCounter from "../hooks/useCharCounter";
import CharacterInfo from "./CharacterInfo";
import "../styles/style2.css";

const MessageInput = () => {
  const { text, remaining, handleChange, limit } = useCharCounter(50);

  return (
    <div className="container">
      <h2>Live Character Counter</h2>

      <textarea
        placeholder="Type your message..."
        value={text}
        onChange={handleChange}
      />

      <CharacterInfo
        total={text.length}
        remaining={remaining}
        limit={limit}
      />
    </div>
  );
};

export default MessageInput;
