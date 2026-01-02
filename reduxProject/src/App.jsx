import { useEffect } from "react";
import "./App.css";
import { useDispatch, useSelector } from "react-redux";
import { fetchWeather } from "./store/actions/weatherAction";
import Search from "./components/Search";
import CurrentWeather from "./components/CurrentWeather";
import ForcastDetails from "./components/ForcastDetails";

function App() {
  const dispatch = useDispatch();
  const city = useSelector((state) => {
    return state.weatherDetails.city;
  });
  useEffect(() => {
    dispatch(fetchWeather(city));
  }, []);
  return (
    <>
      <div className="p-10 flex flex-col items-center">
        <Search />
        <br />
        <CurrentWeather />
        <br />
        <ForcastDetails />
      </div>
    </>
  );
}

export default App;
