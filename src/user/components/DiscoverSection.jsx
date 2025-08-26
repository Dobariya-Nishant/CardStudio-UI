
import React from "react";
import "./DiscoverSection.css";
import birthdayImg from "../../assets/birthday.png";
import fiestaImg from "../../assets/fiesta.png";
import thankyouImg from "../../assets/thankyou.png";
import christmasImg from "../../assets/christmas.png";

const DiscoverSection = () => {
    const cards = [
        { image: birthdayImg, title: "Birthday Card" },
        { image: fiestaImg, title: "Fiesta Cards" },
        { image: thankyouImg, title: "Thank You Cards" },
        { image: christmasImg, title: "Christmas Cards" }
    ];

    return (
        <div className="discover-section">
            <h2>DISCOVER WHAT'S TRENDING</h2>
            <div className="card-grid">
                {cards.map((card, index) => (
                    <div className="card-item" key={index}>
                        <img src={card.image} alt={card.title} />
                        <p>{card.title}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default DiscoverSection;
