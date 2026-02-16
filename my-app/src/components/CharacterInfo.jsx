const CharacterInfo = ({ total, remaining }) => {
  return (
    <div>
      <p>Total Characters: {total}</p>
      <p>Remaining: {remaining}</p>

      {remaining <= 10 && (
        <p className="warning">Warning: Character limit almost reached!</p>
      )}
    </div>
  );
};

export default CharacterInfo;
