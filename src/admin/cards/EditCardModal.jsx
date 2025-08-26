import React, { useRef, useState, useEffect } from 'react';
import "../../assets/Admin/AddCardModal.css";
import { FaTimes, FaImage, FaTrash, FaPen } from "react-icons/fa";

const EditCardModal = ({ onClose, card }) => {
    const fileInputRef = useRef(null);

    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState(null);
    const [category, setCategory] = useState('');
    const [cardName, setCardName] = useState('');
    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (card) {
            setImage(card.image);           // Assume `card.image` is a file URL
            setPreview(card.image);
            setCategory(card.category);
            setCardName(card.name);
        }
    }, [card]);

    const handleBrowseClick = () => {
        fileInputRef.current.click();
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImage(file);
            setPreview(URL.createObjectURL(file));
        }
    };

    const handleImageRemove = () => {
        setImage(null);
        setPreview(null);
    };

    const handleSubmit = () => {
        let newErrors = {};

        if (!image) newErrors.image = "Image is required.";
        if (!category || category === "Choose Category") newErrors.category = "Please select a category.";
        if (!cardName.trim()) newErrors.cardName = "Card name is required.";

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
        } else {
            setErrors({});
            console.log("Updated Card:", {
                image,
                category,
                cardName,
            });
            alert("Card updated successfully!");
        }
    };

    return (
        <div className="modal-overlay">
            <div className="modal-content-card">
                <div className="modal-header">
                    <h3>Edit New Trending Card</h3>
                    <button onClick={onClose} className="close-btn"><FaTimes /></button>
                </div>
                <hr />
                <div className="modal-body">
                    <label className="section-title">Upload New Image</label>

                    {preview ? (
                        <div className="image-preview-box">
                            <img src={preview} alt="Card Preview" className="preview-image" />
                            <div className="image-actions">
                                <button className="edit-btn" onClick={handleBrowseClick}><FaPen /></button>
                                <button className="deletes-btn" onClick={handleImageRemove}><FaTrash /></button>
                            </div>
                        </div>
                    ) : (
                        <div className="upload-box">
                            <FaImage className="upload-icon" />
                            <p>Upload Image Here</p>
                            <span>OR</span>
                            <button className="browse-btn" onClick={handleBrowseClick}>Browse</button>
                        </div>
                    )}
                    {errors.image && <p className="error-text">{errors.image}</p>}
                    <input
                        type="file"
                        ref={fileInputRef}
                        style={{ display: 'none' }}
                        accept="image/*"
                        onChange={handleFileChange}
                    />

                    <div className="form-row">
                        <div className="form-group">
                            <label>Category</label>
                            <select value={category} onChange={(e) => setCategory(e.target.value)}>
                                <option>Choose Category</option>
                                <option>Birthday Card</option>
                                <option>Thank You Card</option>
                                <option>Festival Card</option>
                                <option>Holidays Cards</option>
                            </select>
                            {errors.category && <p className="error-text">{errors.category}</p>}
                        </div>

                        <div className="form-group">
                            <label>Card Name</label>
                            <input
                                type="text"
                                value={cardName}
                                placeholder="Enter Card Name"
                                onChange={(e) => setCardName(e.target.value)}
                            />
                            {errors.cardName && <p className="error-text">{errors.cardName}</p>}
                        </div>
                    </div>

                    <div className="submit-section">
                        <button className="submit-btn" onClick={handleSubmit}>Update</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EditCardModal;
