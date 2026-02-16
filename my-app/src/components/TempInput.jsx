const TempInput = ({ label, value, onChange }) => {
  return (
    <div className="input-group">
      <label>{label}:</label>
      <input
        type="number"
        value={value}
        onChange={onChange}
        placeholder={`Enter ${label}`}
      />
    </div>
  );
};

export default TempInput;
