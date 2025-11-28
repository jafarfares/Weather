import {createContext} from "react";
import { useState,useEffect } from "react";
import axios from "axios";

export const ThemeContext=createContext(null);

//caching
//let cacheData=null;

export default function ThemeProvider({children}){
  
  //API URL
  const API_URL = "https://jsonplaceholder.typicode.com/users";
  
    //Name
    const [getAPI,setGetPI]=useState([]);
    //Email
    const [Data,setData]=useState([]);
    //Error
    const [error, setError] = useState(null);
    //Loading
    const[loading,setLoading]=useState(true);
    //caching
    const[cacheData,setCacheData]=useState(null);
    
    useEffect(()=>{
      if(cacheData){
        setGetPI(cacheData.getAPI);
        setData(cacheData.Data);
        setLoading(false);
      }else{
      const controler=new AbortController()
      const functionData = async()=>{
        try{
          
          const res= await axios.get(API_URL,{params: { _limit: 3},signal:controler.signal});
          setGetPI(res.data);
          
          const res1=await axios.get(API_URL,{params:{_limit:5},signal:controler.signal});
          setData(res1.data);

          const newcacheData={
            getAPI:res.data,
            Data:res1.data,
          }
          setCacheData(newcacheData);
          
        }catch(error){
          if(error.name==="CanceledError"){
            console.log("error");
          }else{
            setError(error.message)
          }
        }finally{
          setLoading(false);
        }
      }
  
      functionData()
        return ()=>{controler.abort()};
      }},[])

    const value={getAPI,Data,error,loading}
    
  return(
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  )

}
