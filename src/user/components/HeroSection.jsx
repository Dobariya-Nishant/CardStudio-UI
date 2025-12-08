import React from "react";
import "./HeroSection.css";
import Slider from "react-slick";
import SliderImage1 from "../../assets/SliderImage1.png"
import SliderImage2 from "../../assets/SliderImage2.png"
import SliderImage3 from "../../assets/SliderImage3.png"

const HeroSection = () => {

    const slides = [
        {
            id: 1,
            title: "Create Stunning Designs in Minutes From Social Media Posts to Wedding Invites!",
            desc: "Easily make personalised digital cards online with Greetings Cards. Find the perfect card for every occasion, crafted with Greetings Cards care to express what words alone cannot.",
            bg: SliderImage1,
        },
        {
            id: 2,
            title: "Design, Personalize, and Share Stunning Cards in Minutes!",
            desc: "Create custom cards for any occasion—quick, easy, and no design skills needed!",
            bg: SliderImage2,
        },
        {
            id: 3,
            title: "Effortless Designs for Every Occasion – From Birthdays to Business!",
            desc: "Beautiful, personalised cards made simple. Just choose, customise, and share!",
            bg: SliderImage3,
        },
    ];

    const settings = {
        dots: true,
        infinite: true,
        speed: 1000,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 4000,
        arrows: false,
    };

    return (
        <>
            <Slider {...settings} className="hero-slider">
                {slides.map((slide) => (
                    <div
                        key={slide.id}
                        className="hero-slide">
                        <div
                            className="hero-bg"
                            style={{
                                backgroundImage: `url(${slide.bg})`,
                            }}
                        >
                            <div className="hero-content">
                                <h1>{slide.title}</h1>
                                <p>{slide.desc}</p>
                                <div className="hero-buttons">
                                    <button className="start-btn">Start For Free</button>
                                    <button className="explore-btn">Explore Template</button>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </Slider>

            {/* <div className="hero">
                <div className="hero-content">
                    <h1>CREATE STUNNING DESIGNS IN MINUTES FROM SOCIAL MEDIA POSTS TO WEDDING INVITES!</h1>
                    <p>
                        Easily make personalised digital cards online with Greetings Cards.
                        Find the perfect card for every <br /> occasion, crafted with Greetings Cards care to express what words alone cannot.
                    </p>
                    <div className="hero-buttons">
                        <button className="start-btn">Start For Free</button>
                        <button className="explore-btn">Explore Template</button>
                    </div>
                </div>
            </div> */}
        </>
    );
};

export default HeroSection;
