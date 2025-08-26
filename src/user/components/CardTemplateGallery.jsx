import React from "react";
import "./CardTemplateGallery.css";
import Frame6 from "../../assets/Frame6.png";
import Framethankyou from "../../assets/Framethankyou.png";
import Framewedding from "../../assets/Framewedding.png";
import Framegraduation from "../../assets/Framegraduation.png";
import Framebabyshower from "../../assets/Framebabyshower.png";
import Framecongratulation from "../../assets/Framecongratulation.png";
import templatetopright from "../../assets/templatetopright.png"


const cards = [
    {
        img: Frame6,
        size: "large",
    },
    {
        img: Framethankyou,
        size: "small",
    },
    {
        img: Framewedding,
        size: "wide",
    },
    {
        img: Framegraduation,
        size: "small",
    },
    {
        img: Framebabyshower,
        size: "large",
    },
    {
        img: Framecongratulation,
        size: "wide",
    },
];

const CardTemplateGallery = () => {
    return (
        <div className="gallery-section">
            <h2>OUR LATEST GREETINGS CARDS TEMPLATE</h2>
            <img src={templatetopright} alt="Leaf" className="templatetopright" />
            <div className="gallery-grid">
                {cards.map((card, index) => (
                    <div key={index} className={`card-box ${card.size}`}
                        style={
                            card.img === Framecongratulation
                                ? { gridColumn: "span 3", }
                                : {}
                        }
                    >
                        <img src={card.img} alt={`card-${index}`} />
                        <button>Browse More</button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CardTemplateGallery;
