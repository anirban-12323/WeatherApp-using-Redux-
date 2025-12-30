import { FETCH_CURRENT_SUCCESS, FETCH_FORCAST_SUCCESS, FETCH_WEATHER_ERROR, FETCH_WEATHER_PENDING, SET_CITY } from "../constant/weatherConstant"

const initialState={
  city:'Delhi',
  current:null,
  forcast:null,
  loading:false,
  error:null
}


export const weatherReducer=(state=initialState,action)=>{

  if(action.type===FETCH_WEATHER_PENDING){
    return{
      ...state,loading:true,error:null
    }

  }else if(action.type===FETCH_CURRENT_SUCCESS){
    return{
      ...state,loading:false,current:action.payload
    }

  }else if(action.type===FETCH_FORCAST_SUCCESS){
    return{
      ...state,loading:false,forcast:action.payload
    }

  }else if(action.type===FETCH_WEATHER_ERROR){
    return{
      ...state,loading:false,error:action.payload
    }

  }else if(action.type===SET_CITY){
    return{
      ...state,city:action.payload
    }

  }else{
    return state
  }

}