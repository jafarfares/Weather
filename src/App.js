import React, { useState, useEffect } from "react";
import axios from "axios";
import moment from "moment";

//Translation hook from i18next labary
import { useTranslation } from 'react-i18next';

let consoleAxios=null;
function App(){

  //object to hook the useTranslation()
  const { t, i18n } = useTranslation();

  //state to change language by button
  const [language,setLanguage]=useState("en");

  const [dateTime,setDateTime]=useState("");
  
  //for Translation language to Arbic 
  //i18n.changeLanguage("ar");
  
  const [temp,setTemp]=useState({number:null,description:"",min:null,max:null,icon:null});

   useEffect(()=>{
   
    axios.get('https://api.openweathermap.org/data/2.5/weather?lat=33.34&lon=44.39&appid=5e7bf0183ac63aa512ca0f081529027e',
      {
        cancelToken:new axios.CancelToken((c)=>{
          consoleAxios=c;
        })
      }
    )
    .then(function (response) {
      // handle success
      const response1=Math.round(response.data.main.temp - 272.15);
      const min=Math.round(response.data.main.temp_min- 272.15);
      const max=Math.round(response.data.main.temp_max- 272.15);
      const description=response.data.weather[0].description;
      const responseIcon=response.data.weather[0].icon;
      console.log(min,max,description);
      setTemp({number:response1,description:description,min:min,max:max,icon:`https://openweathermap.org/img/wn/${responseIcon}@2x.png`});
    })
    .catch(function (error) {
      // handle error
      console.log(error);
    })
    .finally(function () {
      // always executed
    });
    
    return ()=>{
      console.log("consaling")
      consoleAxios();
    }
   },[])

  
  //useEffect for translation
  useEffect(()=>{
   //for Translation language to Arbic 
   //shoud inside the useEffect
   i18n.changeLanguage(language);
   
   if (language === "ar") {
    document.body.dir = "rtl";
    document.body.style.textAlign = "right";
  } else {
    document.body.dir = "ltr";
    document.body.style.textAlign = "left";
  }
  },[language]);


  useEffect(() => {
  setDateTime(moment().format('MMMM Do YYYY, h:mm:ss a'));
  const interval = setInterval(() => {
    setDateTime(moment().format('MMMM Do YYYY, h:mm:ss a'));
  }, 1000);

  return () => clearInterval(interval);
  }, []);
   

  function handlLanguage(){
    if(language==="en"){
      setLanguage("ar")
      i18n.changeLanguage("ar");
    }else{
      setLanguage("en")
      i18n.changeLanguage("en")
    }
    
  }

  return(
  <>
    <div style={{display:"flex",justifyContent:"center",alignItems:"center",width:"100%",height:"100vh",backgroundColor:"#0a5086ff",flexDirection:"column"}}>
      <div style={{boxShadow:"0px 0px 10px rgba(0,0,0,0.5)",width:"35%",backgroundColor:"#224184ff",borderRadius:"5px",display:"flex",flexDirection:"column",padding:"20px",gap:"5px"}}>
        <div style={{display:"flex",flexDirection:"row",gap:"20px",alignItems:"center"}}>
          <h2>{t("Bagdad")}</h2>
          <h4 style={{marginTop:"9px",color:"white"}}>{dateTime}</h4>
        </div>
        <hr/>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",flexDirection:"row",marginTop:"5px",width:"100%"}}>
          <div style={{display:"flex",justifyContent:"center",alignItems:"center",flexDirection:"column"}}>
            <div style={{display:"flex",justifyContent:"center",alignItems:"center",flexDirection:"row"}}>
              <p style={{fontSize:"100px"}}>{temp.number}</p>
              <img src={temp.icon}/>
            </div>
            <div style={{display:"flex",justifyContent:"center",alignItems:"center",flexDirection:"column"}}>
             <h3 style={{marginTop:"15px"}}>{t(temp.description)}</h3>
              <div style={{display:"flex",justifyContent:"center",alignItems:"center",flexDirection:"row",gap:"3px"}}>
               <h5>{t("Grand")}:{temp.max}</h5>
               <h5>|</h5>
               <h5>{t("Minor")}:{temp.min}</h5>
              </div>
            </div>
          </div>
          <div style={{marginRight:"20px"}}>
           <i className="fa-solid fa-cloud" style={{ fontSize: "130px", color: "white" }}></i>
          </div>
          
        </div>
      </div>
      <button style={{color:"white",fontSize:"15px",background:"none",border:"none",marginTop:"10px",marginRight:"420px"}} onClick={handlLanguage}>{language==="ar"?"English":"عربي"}</button>
    </div>
    
  </>
  )
}
export default App;











// import { Routes, Route, Link } from "react-router-dom";

// import Home from "./Home";
// import About from "./About";
// import About2 from "./About2";
// import ThemeProvider from "./Context/context";
// function App() {
//   return (
//     <ThemeProvider value="dark">
//       <div style={{ padding: "20px" }}>
//         <Routes>
//           <Route path="/" element={<Home/>}/>
//           <Route path="/About" element={<About/>}/>
//           <Route path="/About2" element={<About2/>}/>
//         </Routes>
//         <Link to={"/"}>
//           <button>Home</button>
//         </Link>
//         <Link to={"/About"}> 
//           <button>About</button>
//         </Link>
        
//         <Link to={"/About2"}>
//           <button>About2</button>
//         </Link>
//       </div>
//     </ThemeProvider>
//   );
// }

// export default App;






// import React, { useState } from "react";
// import axios from "axios";

// function App() {
//   const API_URL = "https://jsonplaceholder.typicode.com/users";
//   const [data, setData] = useState({ name: "", email: "" });
//   const [message, setMessage] = useState("");

//   const handleSubmit = async () => {
//     try {
//       const res = await axios.post(API_URL, {
//         name: data.name,
//         email: data.email,
//       });
//       setMessage(`User created! ID: ${res.data.id}`);
//     } catch (error) {
//       setMessage(`Error: ${error.response?.data?.error || error.message}`);
//       //console.log("error",{error});
//     }
//   };

//   return (
//     <div>
//       <input
//         type="text"
//         placeholder="Name"
//         value={data.name}
//         onChange={(e) => setData({ ...data, name: e.target.value })}
//       />
//       <input
//         type="email"
//         placeholder="Email"
//         value={data.email}
//         onChange={(e) => setData({ ...data, email: e.target.value })}
//       />
//       <button onClick={handleSubmit}>Submit</button>
//       <p>{message}</p>
//     </div>
//   );
// }

// export default App;
