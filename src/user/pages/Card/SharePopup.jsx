import React, { useState } from "react";
import "./SharePopup.css";
import PrintPopup from "./PrintPopup";
import instagram from "../../../assets/GreetingCard/Instagram.png"
import facebook from "../../../assets/GreetingCard/facebook.png"
import whatsapp from "../../../assets/GreetingCard/whatsapp.png"
import pinterest from "../../../assets/GreetingCard/pinterest.png"
import print from "../../../assets/GreetingCard/print.png"

const SharePopup = ({ isOpen, onClose, cardData }) => {
    const [isPrintOpen, setIsPrintOpen] = useState(false);
    if (!isOpen) return null;

    console.log("CardData", cardData._id);

    const shareLink = cardData.image;

    const handleCopy = () => {
        navigator.clipboard.writeText(shareLink);
    };

    const handleShare = (platform) => {
        let url = "";
        const encodedLink = encodeURIComponent(shareLink);

        switch (platform) {
            case "facebook":
                url = `https://www.facebook.com/sharer/sharer.php?u=${encodedLink}`;
                break;
            case "whatsapp":
                url = `https://api.whatsapp.com/send?text=${encodedLink}`;
                break;
            case "pinterest":
                url = `https://pinterest.com/pin/create/button/?url=${encodedLink}`;
                break;
            case "instagram":
                url = `https://www.instagram.com/?url=${encodedLink}`;
                break;
            // navigator.clipboard.writeText(shareLink);
            // alert("Link copied! Open Instagram and paste it in your bio, story, or DM.");
            //return;
            default:
                return;
        }

        window.open(url, "_blank");
    };

    return (
        <>
            <div className="share-popup-overlay">
                <div className="share-popup-box">
                    <button className="share-popup-close" onClick={onClose}>
                        ✕
                    </button>
                    <h2 className="share-popup-title">SHARE YOUR WORK TO</h2>
                    <hr />

                    <div className="share-popup-section">
                        <p>
                            <b>Design Title:</b> {cardData?.name || "Cool penguins Birthday Cards"}
                        </p>

                        <div className="radio-group">
                            <div>Shareable Link :</div>
                            {/* <label>
                            <input type="radio" name="permission" /> Can View
                        </label>
                        <label>
                            <input type="radio" name="permission" /> Can Edit
                        </label> */}
                        </div>
                        <div className="share-link-box">
                            <input type="text" value={shareLink} readOnly />
                            <button className="copy-btn" onClick={handleCopy}>Copy Link</button>
                        </div>
                    </div>

                    <hr />
                    <div className="share-popup-section">
                        <h3>Share on Social Media</h3>
                        <div className="share-social-icons">
                            <div onClick={() => handleShare("instagram")}>
                                <img src={instagram} alt="instagram" />
                                <p>Instagram</p>
                            </div>
                            <div onClick={() => handleShare("facebook")}>
                                <img src={facebook} alt="facebook" />
                                <p>Facebook</p>
                            </div>
                            <div onClick={() => handleShare("whatsapp")}>
                                <img src={whatsapp} alt="whatsapp" />
                                <p>WhatsApp</p>
                            </div>
                            <div onClick={() => handleShare("pinterest")}>
                                <img src={pinterest} alt="pinterest" />
                                <p>Pinterest</p>
                            </div>
                        </div>
                    </div>

                    <hr />
                    <div className="share-popup-section">
                        <h3>Print</h3>
                        <div
                            className="share-print"
                            onClick={() => setIsPrintOpen(true)}
                        >
                            <img src={print} alt="print" />
                            <p>Print</p>
                        </div>
                    </div>
                </div>
            </div>

            <PrintPopup
                isOpen={isPrintOpen}
                onClose={() => setIsPrintOpen(false)}
                cardData={cardData}
            />

        </>
    );
};

export default SharePopup;
