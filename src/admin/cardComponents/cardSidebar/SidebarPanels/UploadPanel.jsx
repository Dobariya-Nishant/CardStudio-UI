import React, { useState, useEffect } from 'react';
import { FabricImage } from 'fabric';
import { FiUpload, FiTrash2 } from 'react-icons/fi';
import API_ENDPOINTS from '../../../../api/apiConfig';
import { networkRequest } from '../../../../utils/networkRequest';

const UploadPanel = ({ canvas, selectedObject }) => {
    const [images, setImages] = useState([]);
    const [search, setSearch] = useState('');
    const [storage, setStorage] = useState([]);

    function getFileKey(url) {
        const decoded = decodeURIComponent(url);
        const match = decoded.match(/\.amazonaws\.com\/([^?]+)/);
        const fileKey = match ? match[1] : null;
        return fileKey;
    }

    const handleImageUpload = async (e) => {
        const files = Array.from(e.target.files);
        for (let file of files) {
            const formData = new FormData();
            formData.append("files", file);
            formData.append("key", "images");
            try {
                const response = await networkRequest("POST", API_ENDPOINTS.CREATE_STORAGE, formData);
                if (response.statusCode === 200 || response.statusCode === 201) {
                    const imageUrl = response?.data?.url || URL.createObjectURL(file);
                    setImages(prev => [
                        ...prev,
                        { id: imageUrl, file }
                    ]);
                    getAllStorage();
                } else {
                    console.error("Failed to upload image", response);
                }
            } catch (err) {
                console.error("Upload error:", err);
            }
        }
    };

    useEffect(() => {
        getAllStorage();
    }, []);

    const getAllStorage = async () => {
        try {
            const response = await networkRequest("GET", API_ENDPOINTS.GET_ALL_STORAGE, {}, {}, { key: "images" });
            if (response.statusCode === 200) {
                setStorage(response.data.urls || []);
                //console.log("URL", response.data.urls);
            } else {
                console.error("Failed to fetch storage:", response.message);
            }
        } catch (error) {
            console.error("Error fetching storage:", error);
        }
    };

    const handleDelete = async (url) => {
        try {
            const response = await networkRequest("DELETE", API_ENDPOINTS.DELETE_STORAGE, { key: getFileKey(url) }, {}, {});
            getAllStorage();
        } catch (error) {
            console.error("Error deleted storage:", error);
        }
    };


    const addToCanvas = async (imageURL) => {
        if (!canvas) return;
        const img = await FabricImage.fromURL(imageURL, {}, {
            left: 100,
            top: 100,
            scaleX: 0.5,
            scaleY: 0.5,
            selectable: true,
        }, { crossOrigin: 'anonymous' });

        // img.set({
        //     left: 100,
        //     top: 100,
        //     scaleX: 0.5,
        //     scaleY: 0.5,
        //     selectable: true,
        //     crossOrigin: 'anonymous'
        // });

        canvas.add(img);
        canvas.setActiveObject(img);
        canvas.renderAll();
    };


    return (
        <div className="upload-panel">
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
                {storage.map((url, index) => (
                    <div
                        key={index}
                        className="image-preview"
                        onClick={() => addToCanvas(url)}
                    >
                        <img src={url} alt={`Uploaded-${index}`} />
                        <button
                            className="delete-btn"
                            onClick={(e) => {
                                e.stopPropagation();
                                handleDelete(url);
                            }}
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
