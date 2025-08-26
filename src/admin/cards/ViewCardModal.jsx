import React from 'react';
import { FaTimes } from "react-icons/fa";
import "../../assets/Admin/ViewCardModal.css";

const ViewCardModal = ({ onClose, image, category, cardName }) => {
    return (
        <div className="modal-overlay">
            <div className="modal-content view-card">
                <div className="modal-header">
                    <h3>VIEW <br /> CARD</h3>
                    <button onClick={onClose} className="close-btn">
                        <FaTimes />
                    </button>
                </div>
                <hr />
                <div className="modal-body">
                    <div className="image-preview-container">
                        <img src={image} alt="Card Preview" className="card-preview-image" />
                    </div>
                    <div className="card-info">
                        <p><strong>Category :</strong> {category}</p>
                        <p><strong>Card Name :</strong> {cardName}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ViewCardModal;
