import { useEffect,useState } from "react";
import GalaxyCanvas from "./GalaxyCanvas";
import Cookies from "js-cookie"
import "./index.css";
import ConceptsItem from "../ConceptItem";

const Home = () => {
  const [ConceptList, setConceptList] = useState([])
  useEffect(() => {
  const comets = document.querySelectorAll(".comet");

  const handleMouseMove = (e) => {
    comets.forEach((comet) => {
      const rect = comet.getBoundingClientRect();
      const dx = e.clientX - (rect.left + rect.width / 2);
      const dy = e.clientY - (rect.top + rect.height / 2);
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance < 50) {
        comet.style.transform += " translateX(10px)";
        comet.style.animationDirection = "reverse";
        comet.style.filter = "brightness(1.8)";
      } else {
        comet.style.animationDirection = "normal";
        comet.style.filter = "brightness(1)";
      }
    });
  };

  window.addEventListener("mousemove", handleMouseMove);
  return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);
  
  useEffect(() => {
        const jwtToken = Cookies.get("JwtToken")
        const getConcepts = async () => {
              const option = {
                method: "GET",
                headers: {
                  "Content-Type": "application/json",
                   Authorization: `Bearer ${jwtToken}`
                }
                // body: JSON.stringify(loginData)
        
              }
        
              const response = await fetch("http://localhost:3004/concepts/", option)
              const data = await response.json()
               console.log(data)
               console.log(response)
               setConceptList(data)
        
            } 
        
        getConcepts()
            
  },[])

  return (
      <div className="home-container">
           <GalaxyCanvas />

      {/* Neon comet background */}
      <div className="comet-layer">
        {[...Array(20)].map((_, i) => (
          <span key={i} className="comet"></span>
        ))}
      </div>

      <h1 className="home-title">Concept Explorer</h1>

      <ul className="card-grid">
        {ConceptList.map(each => <ConceptsItem details={each} key={each.id} />)}
      </ul>
      {/* <button className="add-btn">＋ Add Concept</button> */}
    </div>
  );
};

export default Home;
