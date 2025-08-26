import React, { useState } from 'react';
import { FabricImage } from 'fabric';
import { FiUpload, FiTrash2 } from 'react-icons/fi';
import adImage from "../../../../assets/GreetingCard/ad-image.png"


const UploadPanel = ({ canvasRef, setActiveImage }) => {
    const [images, setImages] = useState([]);
    const [search, setSearch] = useState('');

    const handleImageUpload = (e) => {
        const files = Array.from(e.target.files);
        const newImages = files.map(file => ({
            id: URL.createObjectURL(file),
            file,
        }));
        setImages(prev => [...prev, ...newImages]);
    };

    const handleDelete = (id) => {
        setImages(prev => prev.filter(img => img.id !== id));
    };

    const addToCanvas = (imageURL) => {
        const canvas = canvasRef?.current?.getCanvas?.();
        if (!canvas) return;
        FabricImage.fromURL(imageURL).then((img) => {
            img.set({
                left: 100,
                top: 100,
                scaleX: 0.5,
                scaleY: 0.5,
                selectable: true,
            });
            canvas.add(img);
            canvas.setActiveObject(img);
            setActiveImage(img);
            canvas.renderAll();
        });
    };

    const filteredImages = images.filter(img =>
        img.file.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="upload-panel">
            <div className="ad-section">
                <h3>Google and Activatree ads</h3>
                <img src={adImage} alt="Ad" className="ad-image" />
            </div>
            <div className="upload-search">
                <input
                    type="text"
                    placeholder="Search Here..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>

            <label htmlFor="upload-input" className="upload-button-label">
                <FiUpload style={{ marginRight: '8px' }} />
                Upload Files
                <input
                    id="upload-input"
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handleImageUpload}
                />
            </label>

            <div className="image-grid">
                {filteredImages.map((img) => (
                    <div
                        key={img.id}
                        className="image-preview"
                        onClick={() => addToCanvas(img.id)}
                    >
                        <img src={img.id} alt="Uploaded" />
                        <button
                            className="delete-btn"
                            onClick={(e) => {
                                e.stopPropagation();
                                handleDelete(img.id);
                            }}
                        // onClick={() => handleDelete(img.id)}
                        >
                            <FiTrash2 color="red" size={16} />
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default UploadPanel;
