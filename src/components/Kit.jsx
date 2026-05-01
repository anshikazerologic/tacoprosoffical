
import { Link } from "react-router-dom";
import "./Disc.css";
import TacoButton from "./TacoButton";

function Kit() {
    return (
        <>
            <div className="ox-card row-rev2">
                <div className="ox-content-2">

                    <h1 className="ox-title">CUISINE CRAFTED BY CULTURE</h1>
                    <p className="ox-description">
                        Inspired by the gastronomic art of Mexico, Taco Pros aims to transport you to the flavors of
                        Mexican Tianguis (market) street foods. We take
                        pride in investing in quality ingredients to
                        ensure our customers get the great taste we’re
                        famous for, because our vision is to present the
                        purest flavors of Mexico.
                    </p>

                  
                        <TacoButton text="Order now"
                            width={window.innerWidth < 768 ? "115px" : "191px"}
                            height={window.innerWidth < 768 ? "51px" : "57px"}
                            fontSize={window.innerWidth < 768 ? "16px" : "24px"}
                            styleType="2"
                            link ="/catering"
                            textColor ="#538C42"
                        
                        />

                        

                </div>
                <div className="ox-image-container">
                    <img src="/culture.jpg" alt="Authentic Mexican Food" className="ox-image" />
                </div>
            </div>
        </>
    )
}

export default Kit;