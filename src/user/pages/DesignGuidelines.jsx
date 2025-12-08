import React from "react";
import FeaturesSection from "../components/FeaturesSection";
import Footer from "../components/Footer";
import "./ComingSoon.css";
import rocketImage from "../../assets/rocketImage.png";
import david from "../../assets/david.png"
import james from "../../assets/james.png"
import sophia from "../../assets/sophia.png"
import olivia from "../../assets/olivia.png"
import michael from "../../assets/michael.png"

const DesignGuidelines = () => {

    const testimonials = [
        {
            name: "Emma Johnson",
            title: "Marketing Director",
            text: "“This platform made it incredibly easy to create and send personalized greeting cards. The designs are absolutely stunning, and the customization options allow for a truly unique touch. I’ve used it for multiple occasions, and every time, the response has been amazing!”",
            img: david,
        },
        {
            name: "David Smith",
            title: "CEO, Tech Innovations",
            text: "A fantastic tool for businesses and individuals alike! The drag- and - drop editor is so intuitive that even someone with no design experience can create a professional - looking card.Plus, the collaboration feature made it seamless for my team to work together on a company holiday card.",
            img: david,
        },
        {
            name: "James Brown",
            title: "Business Consultant",
            text: "I was surprised by how simple yet powerful this tool is! Within minutes, I designed a perfect greeting card for my clients. The pre-made templates are an excellent starting point, and the ability to tweak every detail gives me full creative control.",
            img: james,
        },
        {
            name: "Sophia Martinez",
            title: "Event Planner",
            text: "As an event planner, I need tools that are efficient and easy to use. This platform checks all the boxes! I can create invitations, personalise them, and share them instantly. It has made my job so much easier, and my clients love the professional look!",
            img: sophia,
        },
        {
            name: "Olivia Wilson",
            title: "Creative Designer",
            text: "I have high design standards, and this platform exceeded my expectations. The variety of templates, icons, and fonts make it possible to create something truly unique. Whether it’s a business thank-you card or a personal greeting, I always get compliments on my designs!",
            img: olivia,
        },
        {
            name: "Michael Lee",
            title: "Small Business Owner",
            text: "Running a small business means every interaction with customers counts. This service has made it so easy to send personalised thank-you cards, holiday greetings, and even promotional offers. My customers appreciate the extra effort, and it helps build lasting relationships.",
            img: michael,

        },
    ];

    return (
        <>

            <div className="buygift-container">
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

            <Footer />
        </>
    );
};

export default DesignGuidelines;
