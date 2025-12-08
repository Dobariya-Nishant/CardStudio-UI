import React from 'react';
import gifttreerightbottom from "../../assets/gifttreerightbottom.png"
import video1 from "../../assets/video1.png";
import video2 from "../../assets/video2.png";
import video3 from "../../assets/video3.png";
import video4 from "../../assets/video4.png";
import video5 from "../../assets/video5.png";
import DiscoverSection from '../components/DiscoverSection';
import TemplateSection from '../components/TemplateSection';
import CardTemplateGallery from '../components/CardTemplateGallery';
import { FaPlay, FaArrowLeft, FaArrowRight } from "react-icons/fa";
import "./Trending.css";
import Footer from '../components/Footer';

const Trending = () => {
    const videos = [video1, video2, video3, video4, video5];
    return (

        <>
            <div className="container">
                <div className="buygift-header">
                    <h1>TRENDING</h1>
                    <p>Home &gt; Tranding</p>
                </div>

                <img src={gifttreerightbottom} alt="Leaf" className="gifttreerightbottom" />
            </div>

            <DiscoverSection />

            <div className="trending-section">
                <h2 className="trending-title">TRENDING AI VIDEOS</h2>
                <button className="trending-btn">Let’s Start</button>

                <div className="video-gallery">
                    {videos.map((video, index) => (
                        <div className="video-card" key={index}>
                            <img src={video} alt={`video-${index}`} />
                            <div className="play-icon">
                                <FaPlay />
                            </div>
                        </div>
                    ))}
                </div>

                <div className="video-controls">
                    <button className="arrow-btn"><FaArrowLeft /></button>
                    <button className="arrow-btn"><FaArrowRight /></button>
                </div>
            </div>

            <CardTemplateGallery />
            <TemplateSection />
            <Footer />
        </>
    );
};

export default Trending;
