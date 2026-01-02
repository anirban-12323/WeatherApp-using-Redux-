import axios from "axios";
import {
  FETCH_CURRENT_SUCCESS,
  FETCH_FORCAST_SUCCESS,
  FETCH_WEATHER_ERROR,
  FETCH_WEATHER_PENDING,
  SET_CITY,
} from "../constant/weatherConstant";
const API_KEY = import.meta.env.VITE_WEATHER_API;
export const fetchWeatherPending = () => {
  return { type: FETCH_WEATHER_PENDING };
};
export const fetchCurrentSuccess = (data) => {
  return { type: FETCH_CURRENT_SUCCESS, payload: data };
};
export const fetchForcastSuccess = (data) => {
  return { type: FETCH_FORCAST_SUCCESS, payload: data };
};
export const fetchWeatherError = (error) => {
  return { type: FETCH_WEATHER_ERROR, payload: error };
};
export const setCity = (city) => {
  return { type: SET_CITY, payload: city };
};

export const fetchWeather = (city) => {
  return async (dispatch) => {
    dispatch(fetchWeatherPending());
    try {
      const currentWeatherDetails = await axios(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}`
      );
      const forecastDetails = await axios.get(
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`
      );
      dispatch(fetchCurrentSuccess(currentWeatherDetails.data));
      dispatch(fetchForcastSuccess(forecastDetails.data.list));
    } catch (error) {
      dispatch(fetchWeatherError("something went wrong"));
    }
  };
};
