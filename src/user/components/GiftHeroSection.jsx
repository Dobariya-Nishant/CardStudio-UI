import React from "react";
import './GiftHeroSection.css';
import FriendCard from "../../assets/FriendsCard.png";
import ThankYouCard from "../../assets/ThankYouCard.png";
import BirthdayCard from "../../assets/BirthdayCard.png";
import GiftIcon from "../../assets/GiftIcon.png";
import GroupGift from "../../assets/GroupGift.png";
import gifttopleft from "../../assets/gifttopleft.png"
import gifttreerightbottom from "../../assets/gifttreerightbottom.png"
//import LeafLeft from "../../assets/LeafLeft.png";
//import LeafRight from "../../assets/LeafRight.png";

const GiftHeroSection = () => {
    return (
        <section className="gift-hero">
            <img src={gifttopleft} alt="Leaf" className="leaf-top-left" />
            <div className="gift-hero-left">
                <h1>GIFT JOY, LOVE, AND MEMORIES!</h1>
                <h2>Make Every Occasion Special With A Heartfelt, Personalized Gift.</h2>
                <p>
                    Celebrate every moment with a unique, personalized gift made just for them.<br />
                    Whether it’s a birthday, anniversary, or just because, express your love in a
                    meaningful way. <br /> Create, customize, and share in minutes—effortless and heartfelt!
                </p>
                <button>Start For Free</button>
            </div>
            <div className="gift-hero-right">
                <div className="card-stack">
                    <img src={GroupGift} alt="" className="" />
                    {/* <img src={FriendCard} alt="Main Friend Card" className="main-card" style={{ width: "500px" }} />
                    <img src={ThankYouCard} alt="Thank You Card" className="top-card" />
                    <img src={BirthdayCard} alt="Flower Card" className="middle-card" />
                    <img src={GiftIcon} alt="Birthday Card" className="bottom-card" /> */}
                </div>
            </div>
            <img src={gifttreerightbottom} alt="Leaf" className="gifttreerightbottom" />
        </section>
    );
};

export default GiftHeroSection;
