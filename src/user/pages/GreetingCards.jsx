import React, { useState, useContext } from "react";
import { useNavigate } from 'react-router-dom';
import Bcard1 from "../../assets/GreetingCard/Bcard1.png"
import Bcard2 from "../../assets/GreetingCard/Bcard2.png"
import Bcard3 from "../../assets/GreetingCard/Bcard3.png"
import Bcard4 from "../../assets/GreetingCard/Bcard4.png"
import Bcard5 from "../../assets/GreetingCard/Bcard5.png"
import Bcard6 from "../../assets/GreetingCard/Bcard6.png"
import Bcard7 from "../../assets/GreetingCard/Bcard7.png"
import Bcard8 from "../../assets/GreetingCard/Bcard8.png"
import Bcard9 from "../../assets/GreetingCard/Bcard9.png"
import Bcard10 from "../../assets/GreetingCard/Bcard10.png"
import Bcard11 from "../../assets/GreetingCard/Bcard11.png"
import Bcard12 from "../../assets/GreetingCard/Bcard12.png"
import Bcard13 from "../../assets/GreetingCard/Bcard13.png"
import Bcard14 from "../../assets/GreetingCard/Bcard14.png"
import Bcard15 from "../../assets/GreetingCard/Bcard15.png"
import Bcard16 from "../../assets/GreetingCard/Bcard16.png"
import share from "../../assets/share.png"
import like from "../../assets/like.png"
import custom from "../../assets/custom.png"
import edit from "../../assets/edit.png"
import lock from "../../assets/lock.png"
import remove from "../../assets/remove.png"
import email from "../../assets/email.png"
import { useCard } from "../../context/cardContext";


const GreetingCards = () => {
    const navigate = useNavigate();
    const { state, dispatch } = useCard();

    const handleCustomiseClick = () => {
        dispatch({ type: "CHANGE_MODE", payload: { isCardEdit: true } })
        navigate('/edit-card');
    };


    const cardImages = [
        Bcard1, Bcard2, Bcard3, Bcard4, Bcard5, Bcard6, Bcard7, Bcard8,
        Bcard9, Bcard10, Bcard11, Bcard12, Bcard13, Bcard14, Bcard15, Bcard16
    ];

    const [selectedImage, setSelectedImage] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const handlePreview = (image) => {
        setSelectedImage(image);
        setShowModal(true);
    };

    const handleClose = () => {
        setShowModal(false);
        setSelectedImage(null);
    };

    return (
        <div className="greeting-cards-page">
            <style>
                {`
                    .features-section {
                        background: radial-gradient(circle at 20% 30%, #f9d07a 0%, transparent 40%),
                                    radial-gradient(circle at 80% 20%, #a7e9af 0%, transparent 70%),
                                    radial-gradient(circle at 50% 50%, #e5cbff 0%, transparent 70%),
                                    radial-gradient(circle at 90% 90%, #ffc7b9 0%, transparent 90%);
                        background-blend-mode: screen;
                        padding: 70px 20px;
                        text-align: center;
                        position: relative;
                        overflow: hidden;
                    }

                    .card-container {
                        position: relative;
                        border-radius: 8px;
                        overflow: hidden;
                        box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
                        background: #fff;
                        height: 250px;
                    }

                    .card-image {
                        width: 100%;
                        height: 100%;
                        object-fit: cover;
                        display: block;
                    }

                    .card-buttons {
                        position: absolute;
                        bottom: 10px;
                        left: 50%;
                        transform: translateX(-50%);
                        display: flex;
                        gap: 10px;
                        opacity: 1;
                        transition: opacity 0.3s ease;
                    }

                    .preview-btn,
                    .edit-btn {
                        background: #F1E3FF;
                        color: #222222;
                        border: none;
                        border-radius: 4px;
                        padding: 5px 12px;
                        font-size: 0.8rem;
                        cursor: pointer;
                        transition: all 0.2s ease-in-out;
                    }

                    .hover-show-buttons .card-buttons {
                        opacity: 0;
                        pointer-events: none;
                    }
                    .hover-show-buttons:hover .card-buttons {
                        opacity: 1;
                        pointer-events: auto;
                    }

                    .preview-btn:hover {
                        background: #4CAF50;
                    }

                    .edit-btn:hover {
                        background: #2196F3;
                    }

                    .modal-overlay {
                        position: fixed;
                        top: 0;
                        left: 0;
                        width: 100%;
                        height: 100%;
                        background: rgba(0, 0, 0, 0.5);
                        display: flex;
                        justify-content: center;
                        align-items: center;
                        z-index: 999;
                        padding: 20px;
                        box-sizing: border-box;
                    }

                    .modal-box {
                        background: white;
                        border-radius: 20px;
                        display: flex;
                        flex-direction: row;
                        max-width: 900px;
                        width: 100%;
                        overflow: hidden;
                        box-shadow: 0 0 20px rgba(0,0,0,0.2);
                    }

                    .modal-image-section {
                        flex: 1;
                        padding: 20px;
                        display: flex;
                        flex-direction: column;
                        align-items: center;
                    }

                    .modal-image {
                        width: 100%;
                        max-height: 400px;
                        object-fit: contain;
                        border-radius: 10px;
                    }

                    .close-btn {
                        margin-top: 1rem;
                        padding: 8px 16px;
                        background: #ff4d4f;
                        color: #fff;
                        border: none;
                        border-radius: 5px;
                        cursor: pointer;
                    }

                    .card-details {
                        flex: 1;
                        padding: 24px;
                        background: #fff;
                        font-family: 'Segoe UI', sans-serif;
                    }

                    .top-label {
                        background-color: #00c853;
                        color: white;
                        display: inline-block;
                        font-size: 14px;
                        padding: 4px 10px;
                        border-radius: 20px;
                        font-weight: 600;
                        margin-bottom: 10px;
                    }

                    .card-title {
                        font-size: 20px;
                        font-weight: 700;
                        margin: 5px 0;
                    }

                    .card-subtitle {
                        font-size: 14px;
                        color: #888;
                    }

                    .card-size {
                        font-size: 14px;
                        margin-bottom: 20px;
                        color: #555;
                    }

                    .button-group {
                        display: flex;
                        gap: 10px;
                        margin-bottom: 20px;
                    }

                    .customise-btn {
                        background: #d3c4ff;
                        color: #000;
                        font-weight: 600;
                        border: none;
                        border-radius: 5px;
                        padding: 10px 16px;
                        cursor: pointer;
                        min-width: 200px;
                        height: 40px;
                    }

                    .button-group button {
                        flex: 1; 
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        padding: 10px;
                        height: 40px;
                        border-radius: 5px;
                        border: none;
                        font-weight: 600;
                        cursor: pointer;
                    }

                    .icon-btn {
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        width: 40px;
                        height: 40px;
                        border: none;
                        border-radius: 5px;
                        cursor: pointer;
                    }

                    .share-btn {
                        background: #F1E3FF;
                    }

                    .like-btn {
                        background: #E9E9E9;
                    }

                    .icon-btn img {
                        width: 20px;
                        height: 20px;
                    }

                    .features p {
                        display: flex;
                        align-items: center;
                        font-size: 14px;
                        margin: 10px 0;
                        gap: 10px;
                    }

                    .features p img {
                        width: 18px;
                        height: 18px;
                    }

                    .premium-box {
                        background: #f9f9f9;
                        padding: 15px;
                        border-radius: 5px;
                        margin-top: 20px;
                        width: fit-content;
                    }

                    .premium-box p {
                        display: flex;
                        align-items: center;
                        font-size: 14px;
                        margin: 8px 0;
                        gap: 10px;
                    }

                    .premium-box p img {
                        width: 28px;
                        height: 28px;
                    }

                    .upgrade-btn {
                        background-color: #d3c4ff;
                        color: #000;
                        border: none;
                        font-weight: bold;
                        padding: 10px;
                        border-radius: 5px;
                        margin-top: 10px;
                        cursor: pointer;
                    }
                `}
            </style>
            <div className="features-section">
                <h1 style={{ fontSize: "2rem", letterSpacing: "2px", fontWeight: "500" }}>GREETINGS CARDS</h1>
                <p style={{ color: "#666", fontSize: "0.9rem" }}>
                    Home &gt;&gt; Greeting Cards &gt;&gt; Birthday Cards
                </p>
            </div>
            <div style={{
                background: "#ffffff",
                padding: "2rem"
            }}>
                <div className="filters" style={{
                    display: "flex",
                    justifyContent: "flex-start",
                    gap: "1rem",
                    marginBottom: "2rem",
                    marginLeft: "20rem",
                    height: "30px",
                }}>
                    <select><option>Theme</option></select>
                    <select><option>Photo</option></select>
                    <select><option>Color</option></select>
                    <select><option>Sort by</option></select>
                </div>
                <div className="cards-grid" style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
                    gap: "1.5rem",
                    maxWidth: "1200px",
                    margin: "0 auto"
                }}>
                    {cardImages.map((image, index) => (
                        <div
                            key={index}
                            className={`card-container ${index !== 0 ? 'hover-show-buttons' : ''}`}
                        >
                            <img
                                src={image}
                                alt={`Birthday Card ${index + 1}`}
                                style={{ width: "100%", height: "250px", objectFit: "cover" }}
                            />
                            {(index === 0 || index !== 0) && (
                                <div className="card-buttons">
                                    <button className="preview-btn" onClick={() => handlePreview(image)}>Preview</button>
                                    <button className="edit-btn" onClick={() => handlePreview(image)}>Edit</button>
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                {/* Pagination */}
                <div className="pagination" style={{
                    display: "flex",
                    justifyContent: "center",
                    marginTop: "2rem",
                    gap: "0.5rem"
                }}>
                    <button style={{
                        padding: "0.5rem 0.8rem",
                        border: "1px solid #ccc",
                        borderRadius: "50%",
                        background: "#fff",
                        cursor: "pointer"
                    }}>1</button>
                    <button style={{
                        padding: "0.5rem 0.8rem",
                        border: "1px solid #ccc",
                        borderRadius: "50%",
                        background: "#fff",
                        cursor: "pointer"
                    }}>2</button>
                </div>
            </div>

            {showModal && (
                <div className="modal-overlay" onClick={handleClose}>
                    <div className="modal-box" onClick={e => e.stopPropagation()}>
                        {/* Left Side: Image */}
                        <div className="modal-image-section">
                            <img
                                src={selectedImage}
                                alt="Preview"
                                className="modal-image"
                            />
                            <button onClick={handleClose} style={{
                                marginTop: "1rem",
                                padding: "8px 16px",
                                background: "#ff4d4f",
                                color: "#fff",
                                border: "none",
                                borderRadius: "5px",
                                cursor: "pointer"
                            }}>Close</button>
                        </div>
                        <div className="card-details">
                            <div className="top-label">Free</div>
                            <h2 className="card-title">Cool Birthday Card</h2>
                            <p className="card-subtitle">Birthday Cards</p>
                            <p className="card-size">Card Size 5 x 7 in</p>
                            <div className="button-group">
                                <button className="customise-btn" onClick={handleCustomiseClick}>Customise this template</button>
                                <button className="icon-btn share-btn"><img src={share} alt="Share" /></button>
                                <button className="icon-btn like-btn"><img src={like} alt="Like" /></button>
                            </div>
                            <div className="features">
                                <p><img src={custom} /> 100% fully customisable</p>
                                <p><img src={edit} /> Edit and download on the go</p>
                                <p><img src={share} /> Share and publish anywhere</p>
                            </div>
                            <div className="premium-box">
                                <p><img src={lock} /> Unlock unlimited downloads</p>
                                <p><img src={remove} /> Remove watermark from cards</p>
                                <p><img src={email} />Send emails like a pro</p>
                                <button className="upgrade-btn">Upgrade to premium</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default GreetingCards;
