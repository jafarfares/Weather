import { useContext } from "react";
import { ThemeContext } from "./Context/context";



export default function Home(){

    const { getAPI, Data, error, loading } = useContext(ThemeContext);

    return(
        <div>
          {loading&&<h2>Loading...</h2>}
          {error && <h2 style={{ color: "red" }}>{error}</h2>}
          {getAPI.map((user=>(
            <div key={user.id}>
              <h3>{user.name}</h3>
            </div>
          )))}

          {Data.map((user=>(
            <div key={user.id}>
              <h3>{user.email}</h3>
            </div>
          )))}
        </div>
    )
}