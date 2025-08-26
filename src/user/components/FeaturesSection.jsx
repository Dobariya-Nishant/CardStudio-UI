import React from "react";
import FaRegEdit from "../../assets/FaRegEdit.png";
import FaUsers from "../../assets/FaUsers.png";
import FaCloudDownloadAlt from "../../assets/FaCloudDownloadAlt.png";
import FaCalendarCheck from "../../assets/FaCalendarCheck.png";
import FaGift from "../../assets/FaGift.png";
import featurerightbottom from "../../assets/featurerightbottom.png"
import "./FeaturesSection.css";

const features = [
    {
        icon: FaRegEdit,
        title: "Drag-And-Drop Editor",
        description: "Create stunning greeting cards effortlessly with our user-friendly drag-and-drop editor. No design skills needed—just creativity!",
    },
    {
        icon: FaUsers,
        title: "Collaborate With Teams",
        description: "Work with friends, family, or colleagues to design the perfect card. Share ideas and make it special!",
    },
    {
        icon: FaCloudDownloadAlt,
        title: "Save And Share Anywhere",
        description: "Instantly download, save, and share your cards across social media, email, or print them for a personal touch.",
    },
    {
        icon: FaCalendarCheck,
        title: "Manage Your Event",
        description: "Plan and organize events seamlessly by sending invites and tracking responses—all in one place!",
    },
    {
        icon: FaGift,
        title: "Buy A Gift",
        description: "Pair your card with the perfect gift! Choose from thoughtful options and send love in a few clicks.",
    },
];

const FeaturesSection = () => {
    return (
        <div className="features-section">
            <h2>FEATURES OF CARD STUDIO</h2>
            <div className="features-grid">
                <div className="feature-box">
                    <div className="icon"><img src={FaRegEdit} alt="Drag-And-Drop Editor" className="icon" /></div>
                    <h4>Drag-And-Drop Editor</h4>
                    <p>Create stunning greeting cards effortlessly with our user-friendly drag-and-drop editor. No design skills needed—just creativity!</p>
                </div>
                <div className="feature-box">
                    <div className="icon"><img src={FaUsers} alt="Collaborate With Teams" className="icon" /></div>
                    <h4>Collaborate With Teams</h4>
                    <p>Work with friends, family, or colleagues to design the perfect card. Share ideas and make it special!</p>
                </div>
                <div className="feature-box">
                    <div className="icon"><img src={FaCloudDownloadAlt} alt="Save And Share Anywhere" className="icon" /></div>
                    <h4>Save And Share Anywhere</h4>
                    <p>Instantly download, save, and share your cards across social media, email, or print them for a personal touch.</p>
                </div>
            </div>
            <div className="features-grid-center">
                <div className="feature-box">
                    <div className="icon"><img src={FaCalendarCheck} alt="Manage Your Event" className="icon" /></div>
                    <h4>Manage Your Event</h4>
                    <p>Plan and organize events seamlessly by sending invites and tracking responses—all in one place!</p>
                </div>
                <div className="feature-box">
                    <div className="icon"><img src={FaGift} alt="Buy A Gift" className="icon" /></div>
                    <h4>Buy A Gift</h4>
                    <p>Pair your card with the perfect gift! Choose from thoughtful options and send love in a few clicks.</p>
                </div>
            </div>
            <img src={featurerightbottom} alt="Leaf" className="featurerightbottom" />
            {/* <div className="features-grid">
                {features.map((feature, index) => (
                    <div className="feature-box" key={index}>
                        <div className="icon"><img src={feature.icon} alt={feature.title} className="icon" /></div>
                        <h4>{feature.title}</h4>
                        <p>{feature.description}</p>
                    </div>
                ))}
            </div> */}
        </div>
    );
};

export default FeaturesSection;
