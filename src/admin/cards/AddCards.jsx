import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaImage } from "react-icons/fa";
import API_ENDPOINTS from "../../api/apiConfig";
import { networkRequest } from '../../utils/networkRequest';
import "../../assets/Admin/AddCards.css";

const AddCards = () => {
    const navigate = useNavigate();
    const [imageFile, setImageFile] = useState(null);
    const [backGroundImageFile, setBackGroundImageFile] = useState(null);
    const [image, setImage] = useState(null);
    const [backGroundImage, setBackGroundImage] = useState(null);
    const [mainCategories, setMainCategories] = useState([]);
    const [subCategories, setSubCategories] = useState([]);
    const [mainCategory, setMainCategory] = useState("");
    const [subCategory, setSubCategory] = useState("");
    const [name, setName] = useState("");
    const [price, setPrice] = useState("");
    const [errors, setErrors] = useState({});

    useEffect(() => {
        fetchMainCategories();
    }, []);

    useEffect(() => {
        if (mainCategory) {
            fetchSubCategories(mainCategory);
        } else {
            setSubCategories([]);
        }
    }, [mainCategory]);

    const fetchMainCategories = async () => {
        try {
            const res = await networkRequest("GET", API_ENDPOINTS.GET_ALL_CATEGORY, {}, {}, { type: "main" });
            if (res.statusCode === 200) {
                const data = Array.isArray(res.data) ? res.data : res.data.category || [];
                setMainCategories(data);
            }
        } catch (err) {
            console.error("Error fetching main categories:", err);
        }
    };

    const fetchSubCategories = async (parentId) => {
        try {
            const res = await networkRequest("GET", API_ENDPOINTS.GET_ALL_CATEGORY, {}, {}, { type: "sub", mainCategoryId: parentId });
            if (res.statusCode === 200) {
                const data = Array.isArray(res.data) ? res.data : res.data.category || [];
                setSubCategories(data);
            }
        } catch (err) {
            console.error("Error fetching sub-categories:", err);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const newErrors = {};
        if (!image) newErrors.image = "Please upload an image.";
        if (!backGroundImage) newErrors.backGroundImage = "Please upload background an image.";
        if (!mainCategory) newErrors.mainCategory = "Main category is required.";
        if (!name.trim()) newErrors.name = "Card name is required.";
        setErrors(newErrors);

        if (Object.keys(newErrors).length === 0) {
            try {
                const formData = new FormData();
                formData.append("image", imageFile);
                formData.append("backGroundImage", backGroundImageFile);
                formData.append("mainCategory", mainCategory || "");
                formData.append("name", name);
                formData.append("price", parseInt(price, 10));
                const payload = {
                    image,
                    backGroundImage: backGroundImage,
                    mainCategory: mainCategory,
                    mainCategory: mainCategory || null,
                    name,
                    price: parseInt(price, 10),
                };

                const response = await networkRequest("POST", API_ENDPOINTS.CREATE_CARD, formData);
                if (response.statusCode === 200 || response.statusCode === 201) {
                    navigate("/admin/AllCards");
                } else {
                    console.error("Failed to create card", response);
                }
            } catch (error) {
                console.error("Error submitting card:", error);
            }
        }
    };

    return (
        <div className="add-card-container">
            <h2>Add Card</h2>
            <form className="add-card-form" onSubmit={handleSubmit}>
                <div className="upload-box">
                    <label>Upload New Image</label>
                    <div className="image-upload-area">
                        {image ? (
                            <img src={image} alt="preview" className="preview-image" />
                        ) : (
                            <>
                                <FaImage className="upload-icon" />
                                <p>Upload Image Here</p>
                                <span>OR</span>
                                <label htmlFor="fileUpload" className="browse-btn">
                                    Browse
                                    {/* <input
                                        id="fileUpload"
                                        type="file"
                                        accept="image/*"
                                        hidden
                                        onClick={(e) => (e.target.value = null)}
                                        onChange={(e) => {
                                            const file = e.target.files[0];
                                            if (file) {
                                                const imageUrl = URL.createObjectURL(file);
                                                setImage(imageUrl);
                                            }
                                        }}
                                    /> */}
                                    <input
                                        id="fileUpload"
                                        type="file"
                                        accept="image/*"
                                        hidden
                                        onClick={(e) => (e.target.value = null)}
                                        onChange={(e) => {
                                            const file = e.target.files[0];
                                            if (file) {
                                                setImageFile(file); // actual file
                                                setImage(URL.createObjectURL(file)); // preview
                                            }
                                        }}
                                    />
                                </label>
                            </>
                        )}
                    </div>
                    {image && (
                        <button onClick={() => setImage(null)} className="change-btn">
                            Remove Image
                        </button>
                    )}
                    {errors.image && <p className="error">{errors.image}</p>}
                </div>

                <div className="upload-box">
                    <label>Upload New BackGround Image</label>
                    <div className="image-upload-area">
                        {backGroundImage ? (
                            <img src={backGroundImage} alt="preview" className="preview-image backGroundImage" />
                        ) : (
                            <>
                                <FaImage className="upload-icon" />
                                <p>Upload BackGround Image Here</p>
                                <span>OR</span>
                                <label htmlFor="fileUploadbackGroundImage" className="browse-btn">
                                    Browse
                                    {/* <input
                                        id="fileUploadbackGroundImage"
                                        type="file"
                                        accept="image/*"
                                        onChange={(e) => setBackGroundImage(URL.createObjectURL(e.target.files[0]))}
                                        hidden
                                    /> */}
                                    <input
                                        id="fileUploadbackGroundImage"
                                        type="file"
                                        accept="image/*"
                                        hidden
                                        onClick={(e) => (e.target.value = null)}
                                        onChange={(e) => {
                                            const file = e.target.files[0];
                                            if (file) {
                                                setBackGroundImageFile(file); // actual file
                                                setBackGroundImage(URL.createObjectURL(file)); // preview
                                            }
                                        }}
                                    />
                                </label>
                            </>
                        )}
                    </div>
                    {backGroundImage && (
                        <button onClick={() => setBackGroundImage(null)} className="change-btn">
                            Remove Background Image
                        </button>
                    )}
                    {errors.backGroundImage && <p className="error">{errors.backGroundImage}</p>}
                </div>

                <div className="input-grid">
                    <div className="input-group">
                        <label>Main Category</label>
                        <select
                            value={mainCategory}
                            onChange={(e) => setMainCategory(e.target.value)}
                        >
                            <option value="">Choose Main Category</option>
                            {mainCategories.map(cat => (
                                <option key={cat._id} value={cat._id}>{cat.name}</option>
                            ))}
                        </select>
                        {errors.mainCategory && <p className="error">{errors.mainCategory}</p>}
                    </div>

                    <div className="input-group">
                        <label>Sub Category</label>
                        <select
                            value={subCategory}
                            onChange={(e) => setSubCategory(e.target.value)}
                        >
                            <option value="">Choose Sub Category</option>
                            {subCategories.map(sub => (
                                <option key={sub._id} value={sub._id}>{sub.name}</option>
                            ))}
                        </select>
                    </div>

                    <div className="input-group">
                        <label>Card Name</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Enter Card Name"
                        />
                        {errors.name && <p className="error">{errors.name}</p>}
                    </div>
                    <div className="input-group">
                        <label>Price</label>
                        <input
                            type="text"
                            value={price}
                            placeholder="Enter Price"
                            onChange={(e) => {
                                const val = e.target.value;
                                if (/^\d*$/.test(val)) {
                                    setPrice(val);
                                }
                            }}
                        />
                    </div>
                </div>

                <div className="submit-btn-wrapper">
                    <button type="submit">Submit</button>
                </div>
            </form>
        </div>
    );
};

export default AddCards;
