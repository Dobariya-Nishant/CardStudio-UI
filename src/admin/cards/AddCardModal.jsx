import React, { useRef, useState } from 'react';
import "../../assets/Admin/AddCardModal.css";
import { FaTimes, FaImage } from "react-icons/fa";

const AddCardModal = ({ onClose }) => {
    const fileInputRef = useRef(null);
    const [selectedFile, setSelectedFile] = useState(null);
    const [category, setCategory] = useState('');
    const [cardName, setCardName] = useState('');
    const [errors, setErrors] = useState({});

    const handleBrowseClick = () => {
        fileInputRef.current.click();
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        setSelectedFile(file);
    };

    const handleSubmit = () => {
        let newErrors = {};

        if (!selectedFile) newErrors.image = "Image is required.";
        if (!category || category === "Choose Category") newErrors.category = "Please select a category.";
        if (!cardName.trim()) newErrors.cardName = "Card name is required.";

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
        } else {
            setErrors({});
            console.log("Form Submitted:", {
                image: selectedFile,
                category,
                cardName,
            });
            alert("Form submitted successfully!");
        }
    };

    return (
        <div className="modal-overlay">
            <div className="modal-content-card">
                <div className="modal-header">
                    <h3>Add New Trending Card</h3>
                    <button onClick={onClose} className="close-btn"><FaTimes /></button>
                </div>
                <hr />
                <div className="modal-body">
                    <label className="section-title">Upload New Image</label>
                    <div className="upload-box">
                        <FaImage className="upload-icon" />
                        <p>Upload Image Here</p>
                        <span>OR</span>
                        <button className="browse-btn" onClick={handleBrowseClick}>Browse</button>
                        <input
                            type="file"
                            ref={fileInputRef}
                            style={{ display: 'none' }}
                            accept="image/*"
                            onChange={handleFileChange}
                        />
                        {errors.image && <p className="error-text">{errors.image}</p>}
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Category</label>
                            <select value={category} onChange={(e) => setCategory(e.target.value)}>
                                <option>Choose Category</option>
                                <option>Birthday Card</option>
                                <option>Thank You Card</option>
                                <option>Festival Card</option>
                            </select>
                            {errors.category && <p className="error-text">{errors.category}</p>}
                        </div>

                        <div className="form-group">
                            <label>Card Name</label>
                            <input
                                type="text"
                                placeholder="Enter Card Name"
                                value={cardName}
                                onChange={(e) => setCardName(e.target.value)}
                            />
                            {errors.cardName && <p className="error-text">{errors.cardName}</p>}
                        </div>
                    </div>

                    <div className="submit-section">
                        <button className="submit-btn" onClick={handleSubmit}>Submit</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AddCardModal;
