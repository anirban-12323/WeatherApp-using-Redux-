import axios from "axios"
import { FETCH_CURRENT_SUCCESS, FETCH_FORCAST_SUCCESS, FETCH_WEATHER_ERROR, FETCH_WEATHER_PENDING, SET_CITY } from "../constant/weatherConstant"

 export const fetchWeatherPending=()=>{
  return{type:FETCH_WEATHER_PENDING}
}
 export const fetchCurrentSuccess=(data)=>{
  return {type:FETCH_CURRENT_SUCCESS,
  payload:data}
}
export const fetchForcastSuccess=(data)=>{
  return {type:FETCH_FORCAST_SUCCESS,
    payload:data
  }
}
 export const fetchWeatherError=(error)=>{
  return {type:FETCH_WEATHER_ERROR,
    payload:error
  }
}
 export const setCity=(city)=>{
 return {type:SET_CITY,
  payload:city}
}

export const fetchWeather=()=>{
  const response=axios('https://api.openweathermap.org/data/2.5/weather?lat={lat}&lon={lon}&appid={API key}')
}