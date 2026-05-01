import React, { useEffect, useRef } from "react";
import "./TimelineLayout.css";
import ScrollSVG from "../pages/ScrollSVG";
import { Link } from "react-router-dom";

import CounterSection from "../components/CounterSection"
import TacoButton from "./TacoButton";

const ScrollCard = ({ children, className = "", triggerY = 0 }) => {

    const ref = useRef(null);

    useEffect(() => {

        const handleScroll = () => {

            const scrollY = window.scrollY;

            if (scrollY > triggerY) {
                ref.current.classList.add("show");
            }

        };

        window.addEventListener("scroll", handleScroll);

        handleScroll();

        return () => window.removeEventListener("scroll", handleScroll);

    }, [triggerY]);

    return (
        <div ref={ref} className={`timeline-card ${className}`}>
            <div className="card-contentt boxed">
                {children}
            </div>
        </div>
    );
};

export default function TimelineLayout() {

    return (
        <div className="main-wrapper">

            <div className="svgg">

            </div>

            <section className="container-x dotted-background ">

                <ScrollCard className="card-red card-1" triggerY={0}>
                    <div className="cardOne">
                        <img src="a1.png" className="cardOneImg" />
                        <div className="cardOneContent">
                            <span>OUR STORY</span>
                            <h2>WHERE IT STARTED</h2>
                            <p>
                                In Mexico, food has always been more
                                than just a meal — it’s an experience...
                                and an experiment. Blending spices,
                                roasting chilies, and perfecting recipes
                                not with cookbooks, but with curiosity.
                                Every dish is a discovery, every spice a
                                new note in the story of flavor.
                            </p>
                        </div>
                    </div>
                </ScrollCard>

                <ScrollCard className="card-yellow card-2" triggerY={100}>
                    <div className="cardTwoContent">
                        <img src="./a2.png" className="cardTwoLeft" />
                        <img src="./a3.png" className="cardTwoRight" />
                    </div>
                </ScrollCard>

                <ScrollCard className="card-cyan card-3" triggerY={400}>

                    <div className="cardThree">
                        <div className="cardThreeLeft">
                            <img src="/a4.jpg" />
                            <img src="/a5.jpg" />
                        </div>
                        <div className="cardThreeRight">
                            <p>That spirit of experimentation, love, and
                                authenticity, that's our drive. Taco Pros
                                was built on the belief that Mexican food
                                should surprise, comfort, and connect.</p>
                        </div>
                    </div>

                </ScrollCard>

                <ScrollCard className="card-pink card-4" triggerY={600}>
                    <div className="cardFour" style={{ flexDirection: "row-reverse" }}>
                        <div className="cardFourLeft">
                            <img src="./a6.jpg" />
                            <img src="./a7.png" />
                            <img src="./a8.jpg" />
                        </div>
                        <div className="cardFourRight">
                            <p>
                                At Taco Pros, we share with you
                                a journey. A journey of flavors
                                discovered, perfected, and
                                shared — one unforgettable first
                                bite at a time.
                            </p>

                        </div>
                    </div>
                </ScrollCard>

                <CounterSection />

                <section className="map-new">
                    <div className="mapBoxv">
                        <div className="mapcontent">
                            <p className="mapH">Find A Tacopros </p>

                            <Link to="/locations" data-discover="true">
                               

                                <TacoButton text="Our Locations"
                                    width={window.innerWidth < 768 ? "155px" : "302px"}
                                    height={window.innerWidth < 768 ? "51px" : "57px"}
                                    styleType="2"
                                    fontSize={window.innerWidth < 768 ? "18px" : "24px"}
                                    link="/locations"
                                />

                        

                            </Link>
                        </div>
                    </div>
                </section>

                <ScrollCard className="card-orange card-5" triggerY={1200}>
                    <div className="cardFive">
                        <div className="cardfiveLeft">
                            <span>THE MISSION STAYS THE SAME</span>
                            <h2>
                                KEEP IT BOLD
                                KEEP IT REAL
                                KEEP IT COMING!
                            </h2>
                            <p>
                                No fluff. No shortcuts. Just real food, made by
                                real pros, with real flavor that hits every time.
                            </p>

                

                             <TacoButton text="Order Now"
                                    width={window.innerWidth < 768 ? "155px" : "302px"}
                                    height={window.innerWidth < 768 ? "51px" : "57px"}
                                    styleType="1"
                                    fontSize={window.innerWidth < 768 ? "18px" : "24px"}
                                    link="/locations"
                                />
                                 <div className="bottomTile"></div>
                        </div>

                        <div className="cardfiveRight">
                            <img src="tp taqueria only uncle.webp"/>
                        </div>
                    </div>

                   
                </ScrollCard>

            </section>




            <section className="dnone">
                <div className="jhv-container">
                    <div className="jhv-top-section">
                        <div className="jhv-image-wrapper">
                            <img
                                src="/Image (Colorful Mexican street).png"
                                alt="Mexican Street"
                                className="jhv-main-img"
                            />
                        </div>
                        <div className="jhv-header-content">
                            <span className="jhv-subheadline">OUR STORY</span>
                            <h1 className="jhv-main-title">
                                WHERE IT
                                <br />
                                STARTED
                            </h1>
                        </div>
                    </div>
                    <div className="jhv-content-section">
                        <p className="jhv-body-text">
                            In Mexico, food has always been more than just a meal - it's an
                            experience....and a an experiment. Blending spices, roasting chilies, and
                            perfecting recipes not with cookbooks, but with curiosity. Every dish is a
                            discovery, every spice a new note in the story of flavor.
                        </p>
                    </div>
                </div>

                <div className="jhv-gallery-container">
                    <div className="jhv-img-row jhv-left">
                        <img
                            src="/XMLID_228_.png"
                            alt="Mexican Skulls"
                            className="da jhv-gallery-img jhv-portrait"
                        />
                    </div>
                    <div className="jhv-img-row jhv-right">
                        <img
                            src="/XMLID_233_.png"
                            alt="Cooking on grill"
                            className="jhv-gallery-img jhv-landscape db"
                        />
                    </div>
                    <div className="jhv-img-row jhv-left hgh">
                        <img
                            src="/XMLID_5829_.png"
                            alt="Eating a taco"
                            className="jhv-gallery-img jhv-square"
                        />
                    </div>
                    <div className="jhv-footer-content">
                        <p className="jhv-footer-text">
                            The spirit of experimentation, love and authenticity, that's our drive.
                            Taco Pros was built on the belief that Mexican food should surprise,
                            comfort and connect.
                        </p>
                    </div>
                </div>

                <div className="jhv-final-section">
                    <div className="jhv-img-row jhv-left">
                        <img
                            src="/XMLID_6684_.png"
                            alt="Taco Spread"
                            className="jhv-gallery-img jhv-wide dc"
                        />
                    </div>
                    <div className="jhv-img-row jhv-right">
                        <img
                            src="/XMLID_6681_.png"
                            alt="Person at bar"
                            className="jhv-gallery-img jhv-portrait-small"
                        />
                    </div>
                    <div className="jhv-img-row jhv-left">
                        <img
                            src="/XMLID_222_.png"
                            alt="Holding a sandwich"
                            className="jhv-gallery-img jhv-square-small"
                        />
                    </div>
                    <div className="jhv-footer-content">
                        <p className="jhv-footer-text">
                            At Taco Pros, we share with you a journey. A journey of flavors
                            discovered, perfected, and shared - one unforgettable first bite at a
                            time.
                        </p>
                    </div>
                    <div className="jhv-img-row">
                        <img
                            src="/XMLID_227_.png"
                            alt="Large food spread"
                            className="jhv-gallery-img jhv-full-width"
                        />
                    </div>
                    <hr className="jhv-divider" />
                </div>

                <CounterSection />

                <section className="map-new">
                    <div className="mapBoxv">
                        <div className="mapcontent">
                            <p className="mapH">Find A Tacopros  </p>

                            <Link to="/locations" data-discover="true">
                                <div className="jhv-cta-button-2">
                                    Our Locations
                                </div>
                            </Link>
                        </div>
                    </div>
                </section>



                <div className="jhv-cta-container">
                    <span className="jhv-cta-subheadline">THE MISSION STAYS THE SAME</span>
                    <div className="jhv-headline-stack">
                        <h2 className="jhv-bold-title">KEEP IT BOLD</h2>
                        <h2 className="jhv-bold-title">KEEP IT REAL</h2>
                        <h2 className="jhv-bold-title">KEEP IT COMING!</h2>
                    </div>
                    <p className="jhv-cta-body">
                        No fluff. No shortcuts. Just real food, made by real pros, with real flavor
                        that hits every single time.
                    </p>
                    <a href="#" className="jhv-cta-button">
                        ORDER NOW
                    </a>
                </div>



            </section>

            <div className="mySpace"></div>

        </div>
    );
}