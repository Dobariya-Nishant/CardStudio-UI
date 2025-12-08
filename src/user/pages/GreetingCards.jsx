import React, { useState, useEffect } from "react";
//import { useCard } from "../../context/cardContext";
import "./GreetingCards.css";
import { useNavigate, useOutletContext } from "react-router-dom";
import API_ENDPOINTS from "../../api/apiConfig";
import { networkRequest } from "../../utils/networkRequest";
import gifttreerightbottom from "../../assets/gifttreerightbottom.png"
import share from "../../assets/share.png"
import like from "../../assets/like.png"
import custom from "../../assets/custom.png"
import edit from "../../assets/edit.png"
import lock from "../../assets/lock.png"
import remove from "../../assets/remove.png"
import email from "../../assets/email.png"
import Footer from "../components/Footer";

const GreetingCards = () => {
    const navigate = useNavigate();
    //const { state, dispatch } = useCard();
    const { openLoginModal } = useOutletContext();
    const isLoggedIn = !!localStorage.getItem("token");

    const handleCustomiseClick = (id) => {
        if (!isLoggedIn) {
            openLoginModal();
            return;
        }
        //dispatch({ type: "CHANGE_MODE", payload: { isCardEdit: true } })
        navigate(`/edit-card/${id}`);
    };

    const [selectedImage, setSelectedImage] = useState(null);
    const [showModal, setShowModal] = useState(false);

    const handlePreview = (card) => {
        setSelectedImage(card);
        setShowModal(true);
    };

    const handleClose = () => {
        setShowModal(false);
        setSelectedImage(null);
    };

    const [cardData, setCardData] = useState([]);
    useEffect(() => {
        getAllCards();
    }, []);

    const getAllCards = async () => {
        try {
            const response = await networkRequest("GET", API_ENDPOINTS.GET_ALL_CARD, {}, {}, {});
            if (response.statusCode === 200 || response.statusCode === 201) {
                setCardData(response.data);
            } else {
                console.error("Unexpected API response format:", response.data);
            }
        } catch (error) {
            console.error("Error fetching card:", error);
        }
    };

    return (
        <>
            {/* <div className="greeting-cards-page"> */}
            <div className="container">
                <div className="buygift-header">
                    <h1>GREETINGS CARDS</h1>
                    <p>Home &gt;&gt; Greeting Cards &gt;&gt; Birthday Cards</p>
                </div>
                <img src={gifttreerightbottom} alt="Leaf" className="gifttreerightbottom" />
                <div className="filters-dropdown">
                    <select><option>Theme</option></select>
                    <select><option>Photo</option></select>
                    <select><option>Color</option></select>
                    <select><option>Sort by</option></select>
                </div>
            </div>

            <div className="cards-grid">
                {cardData.length > 0 ? (
                    cardData.map((card, index) => (
                        <div
                            key={card._id || index}
                            className={`card-container hover-show-buttons`}
                        >
                            <img
                                src={card.image}
                                alt={card.name || `Card ${index + 1}`}
                            />
                            <div className="card-buttons">
                                <button
                                    className="preview-btn"
                                    onClick={() => handlePreview(card)}
                                >
                                    Preview
                                </button>
                                <button
                                    className="edit-btn"
                                    onClick={() => handleCustomiseClick(card?._id)}
                                >
                                    Edit
                                </button>
                            </div>
                        </div>
                    ))
                ) : (
                    <p style={{ textAlign: "center" }}>Loading cards...</p>
                )}
            </div>

            <div className="pagination">
                <button>1</button>
                <button>2</button>
            </div>

            {showModal && selectedImage && (
                <div className="modal-overlay" onClick={handleClose}>
                    <div className="modal-box" onClick={e => e.stopPropagation()}>
                        <div className="modal-image-section">
                            <img src={selectedImage.image} alt="Preview" className="modal-image" />
                            <button className="close-cancle-btn" onClick={handleClose}>Close</button>
                        </div>
                        <div className="card-details">
                            <div className="top-label">
                                {selectedImage?.isPremium ? "Premium" : "Free"}
                            </div>
                            <h2 className="card-title">{selectedImage?.name}</h2>
                            <p className="card-subtitle">{selectedImage?.mainCategory?.name}</p>
                            <p className="card-size">Orientation: {selectedImage?.orientation}</p>
                            <p className="card-size">Price: ${selectedImage?.price}</p>
                            <div className="button-group">
                                <button
                                    className="customise-btn"
                                    onClick={() => handleCustomiseClick(selectedImage?._id)}
                                >
                                    Customise this template
                                </button>
                                <button className="icon-btn share-btn"><img src={share} alt="Share" /></button>
                                <button className="icon-btn like-btn"><img src={like} alt="Like" /></button>
                            </div>
                            <div className="features">
                                <p><img src={custom} alt="custom" /> 100% fully customisable</p>
                                <p><img src={edit} alt="edit" /> Edit and download on the go</p>
                                <p><img src={share} alt="share" /> Share and publish anywhere</p>
                            </div>
                            <div className="premium-box">
                                <p><img src={lock} alt="lock" /> Unlock unlimited downloads</p>
                                <p><img src={remove} alt="remove" /> Remove watermark from cards</p>
                                <p><img src={email} alt="email" />Send emails like a pro</p>
                                <button className="upgrade-btn">Upgrade to premium</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
            <Footer />
            {/* </div> */}
        </>
    );
};

export default GreetingCards;
