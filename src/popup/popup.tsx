import React, { useEffect } from "react";
import ReactDOM from "react-dom";
import "./popup.css";
import { fetchOpenWeatherData } from "../utils/api";

useEffect(() => {
  fetchOpenWeatherData("London")
    .then((data) => console.log(data))
    .catch((error) => console.log(error));
}, []);

const App: React.FC<{}> = () => {
  return (
    <div>
      <img src="icon.png" />
    </div>
  );
};

const root = document.createElement("div");
document.body.appendChild(root);
ReactDOM.render(<App />, root);
