import { createStore } from "redux";
import { weatherReducer } from "./reducer/weatherReducer";
const store=createStore(weatherReducer)
export default store