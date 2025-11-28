import { useContext } from "react";
import { ThemeContext } from "./Context/context";

export default function About({data}){
  const{getAPI,Data,error,loading}=useContext(ThemeContext);
  return(
    <div>
      {loading&&<h2>Loading...</h2>}
      {error&&<h2>{error}</h2>}
      {getAPI.map((user=>(
       <h2>{user.name}</h2>
      )))
      }
      {Data.map((user=>(
       <h2>{user.email}</h2>
      )))
      }
    </div>
  )
}