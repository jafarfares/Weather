import { useContext } from "react";
import { ThemeContext } from "./Context/context";

export default function About2({data}){

    const{getAPI,Data,error,loading}=useContext(ThemeContext)

    return(
        <div>
            {loading&&<h2>loading...</h2>}
            {error && <h2 style={{ color: "red" }}>{error}</h2>}
            {getAPI.map((user=>(
                <h2>{user.name}</h2>
            )))}
            {Data.map((user=>(
                <h3>{user.email}</h3>
            )))}
        </div>
    )
}