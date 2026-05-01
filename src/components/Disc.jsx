
import { Link } from "react-router-dom";
import "./Disc.css";
import TacoButton from "./TacoButton";


function Disc() {
    return (
        <>
            <div className="ox-card row-rev">
                <div className="ox-content">
                    {/* <span className="ox-overline">LOREM IPSUM</span> */}
                    <h1 className="ox-title">AN AUTHENTIC MEX-EXPERIENCE!</h1>
                    <p className="ox-description">
                        The pros cook with straight-up mercado energy — loud, smoky, real. Comal-born smoke, sunrise-built flavor, pure mercado sabor with zero polish and all corazón.
                    </p>


                    {/* <Link to="/our-story" className="ox-cta">
                        OUR STORY
                        <span className="ox-arrow">→</span> */}

                        <div style={{marginTop : "100px"}}>
                            <TacoButton text="ORDER online"
                            width={window.innerWidth < 768 ? "115px" : "191px"}
                            height={window.innerWidth < 768 ? "51px" : "57px"}
                            fontSize={window.innerWidth < 768 ? "16px" : "24px"}
                            styleType="2"
                            textColor ="#e4531e"
                        
                        />
                        </div>

                        

                   
                </div>
                <div className="ox-image-container">
                    <img src="/tp site square nachos.jpg" alt="Authentic Mexican Food" className="ox-image" />
                </div>
            </div>
        </>
    )
}

export default Disc;