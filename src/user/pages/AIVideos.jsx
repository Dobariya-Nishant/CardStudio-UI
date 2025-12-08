import React, { useState, useRef, useEffect } from 'react';
import NavbarCard from "./NavbarCard";
import VideoContent from './Card/VideoContentAction/VideoContent';
import RightSidebar from "./Card/Sidebars/RightSidebar";
import VideoPagePreview from './Card/Sidebars/VideoPagePreview';

const AIVideos = () => {

    const [activeSection, setActiveSection] = useState("video-generate");
    const [showShare, setShowShare] = useState(false);
    const canvasRef = useRef(null);
    const [activeImage, setActiveImage] = useState(null);

    return (
        <>
            <NavbarCard
                activeSection={activeSection}
                setActiveSection={setActiveSection}
                onShareClick={() => setShowShare(true)}
            />

            <VideoContent />

            <div className="edit-page">
                <RightSidebar
                    activeSection={activeSection}
                    canvasRef={canvasRef}
                />
                <VideoPagePreview />
            </div>



            {/* <div className="buygift-container">
                <div className="comingsoon-container">
                    <div className="comingsoon-content">
                        <h1>
                            Something Exciting is <br /> Coming Soon!
                        </h1>
                        <p>
                            We're preparing a new feature at CardStudio that will make creating
                            cards and videos easier and more fun than ever!
                        </p>
                        <div className="email-input-box">
                            <input type="email" placeholder="✉ Enter your email" />
                            <button>Notify Me ▶</button>
                        </div>
                    </div>

                    <div className="comingsoon-image">
                        <img src={rocketImage} alt="Rocket Launch Illustration" />
                    </div>
                </div>
            </div>
            <FeaturesSection />
            <section className="testimonials">
                <div className="aboutus-heading">
                    <h2 className="section-title">WHAT OUR USERS SAY</h2>
                </div>
                <div className="testimonial-cards">
                    {testimonials.map((t, i) => (
                        <div className="testimonial-card" key={i}
                            style={{
                                marginTop: `${i % 2 === 0 ? '20px' : '-20px'}` // alternate up-down
                            }}
                        >
                            <div className="user-info">
                                <img src={t.img} alt={t.name} className="user-img" />
                                <div>
                                    <h4 className="user-name">{t.name}</h4>
                                    <p className="user-title">{t.title}</p>
                                </div>
                            </div>
                            <p className="testimonial-text">"{t.text}"</p>
                        </div>
                    ))}
                </div>
            </section>
            <Footer /> */}
        </>
    );
};

export default AIVideos;
