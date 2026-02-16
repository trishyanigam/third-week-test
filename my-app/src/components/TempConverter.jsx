import useTemperature from "../hooks/useTemperature";
import TempInput from "./TempInput";
import "../styles/style3.css";

const TempConverter = () => {
  const { celsius, setCelsius, fahrenheit, setFahrenheit } =
    useTemperature();

  return (
    <div className="container">
      <h2>Temperature Converter</h2>

      <TempInput
        label="Celsius"
        value={celsius}
        onChange={(e) => setCelsius(e.target.value)}
      />

      <TempInput
        label="Fahrenheit"
        value={fahrenheit}
        onChange={(e) => setFahrenheit(e.target.value)}
      />
    </div>
  );
};

export default TempConverter;
