import React, { useState, useEffect } from 'react';
import { FabricImage } from 'fabric';
import { FiUpload, FiTrash2 } from 'react-icons/fi';
import adImage from "../../../../assets/GreetingCard/ad-image.png"
import API_ENDPOINTS from '../../../../api/apiConfig';
import { networkRequest } from '../../../../utils/networkRequest';


const UploadPanel = ({ canvasRef, setActiveImage }) => {
    const [images, setImages] = useState([]);
    const [search, setSearch] = useState('');
    const [storage, setStorage] = useState([]);

    function getFileKey(url) {
        const decoded = decodeURIComponent(url);
        const match = decoded.match(/\.amazonaws\.com\/([^?]+)/);
        const fileKey = match ? match[1] : null;
        return fileKey;
    }

    const handleImageUpload1 = (e) => {
        const files = Array.from(e.target.files);
        const newImages = files.map(file => ({
            id: URL.createObjectURL(file),
            file,
        }));
        setImages(prev => [...prev, ...newImages]);
    };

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
                    setImages((prev) => [...prev, { id: imageUrl, file }]);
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
            const response = await networkRequest(
                "GET",
                API_ENDPOINTS.GET_ALL_STORAGE,
                {},
                {},
                { key: "images" }
            );
            if (response.statusCode === 200) {
                setStorage(response.data.urls || []);
            } else {
                console.error("Failed to fetch storage:", response.message);
            }
        } catch (error) {
            console.error("Error fetching storage:", error);
        }
    };

    const handleDelete1 = (id) => {
        setImages(prev => prev.filter(img => img.id !== id));
    };

    const handleDelete = async (url) => {
        try {
            const response = await networkRequest(
                "DELETE",
                API_ENDPOINTS.DELETE_STORAGE,
                { key: getFileKey(url) },
                {},
                {}
            );
            getAllStorage();
        } catch (error) {
            console.error("Error deleted storage:", error);
        }
    };

    const addToCanvas1 = (imageURL) => {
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

    const addToCanvas = async (imageURL) => {
        const canvas = canvasRef?.current?.getCanvas?.();
        if (!canvas) return;

        const img = await FabricImage.fromURL(imageURL, {
            crossOrigin: "anonymous",
        });

        img.set({
            left: 100,
            top: 100,
            scaleX: 0.5,
            scaleY: 0.5,
            selectable: true,
        });

        canvas.add(img);
        canvas.setActiveObject(img);
        canvas.renderAll();
    };

    // const filteredImages = images.filter(img =>
    //     img.file.name.toLowerCase().includes(search.toLowerCase())
    // );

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
                {storage.map((url, index) => (
                    <div
                        key={index}
                        className="image-preview"
                        onClick={() => addToCanvas(url)}
                    >
                        <img src={url} crossOrigin="anonymous" alt={`Uploaded-${index}`} />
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

            {/* <div className="image-grid">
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
                        >
                            <FiTrash2 color="red" size={16} />
                        </button>
                    </div>
                ))}
            </div> */}
        </div>
    );
};

export default UploadPanel;
