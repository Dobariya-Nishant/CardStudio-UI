import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../../assets/Admin/SubCategory.css";
import { FaTrash } from "react-icons/fa";
import API_ENDPOINTS from "../../api/apiConfig";
import { networkRequest } from '../../utils/networkRequest';

const SubCategory = () => {
    const navigate = useNavigate();
    const [mainCategories, setMainCategories] = useState([]);
    const [mainCategory, setMainCategory] = useState("");
    const [subCategory, setSubCategory] = useState("");
    const [data, setData] = useState([]);
    const [error, setError] = useState("");
    const [formData, setFormData] = useState({
        main: "",
        sub: "",
    });

    useEffect(() => {
        getAllMainCategories();
        getAllSubCategory();
    }, []);


    const getAllMainCategories = async () => {
        try {
            const response = await networkRequest("GET", API_ENDPOINTS.GET_ALL_CATEGORY, {}, {}, { type: "main" });
            if (response.statusCode === 200) {
                const categories = Array.isArray(response.data)
                    ? response.data
                    : response.data.category || [];

                setMainCategories(categories);
            } else {
                console.error("Failed to fetch main categories.");
            }
        } catch (err) {
            console.error("Error fetching main categories:", err);
        }
    };


    const getAllSubCategory = async () => {
        try {
            const response = await networkRequest("GET", API_ENDPOINTS.GET_ALL_SUB_CATEGORY, {}, {}, { type: "sub" });
            console.log("API SUB Response:", response);
            if (response.statusCode === 200) {
                if (Array.isArray(response.data)) {
                    setData(response.data)
                } else if (Array.isArray(response.data)) {
                    setData(response.data.category);
                } else {
                    console.error("Unexpected API response format:", response.data);
                }
            } else {
                console.error("Failed to fetch category:", response.message);
            }
        } catch (error) {
            console.error("Error fetching category:", error);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!mainCategory || !subCategory.trim()) {
            setError("Both fields are required.");
            return;
        }

        setError("");
        try {
            const formData = new FormData();
            formData.append("mainCategoryId", mainCategory);
            formData.append("name", subCategory);
            formData.append("type", "sub");
            const response = await networkRequest("POST", API_ENDPOINTS.CREATE_SUB_CATEGORY, formData);

            if (response.statusCode === 200 || response.statusCode === 201) {
                console.log("Sub Category created successfully!");
                setSubCategory("");
                setMainCategory("");
                getAllSubCategory();
            } else {
                console.error("Failed to create sub category", response);
            }
        } catch (error) {
            console.error("Error adding sub category:", error);
        }
    };


    const handleDelete = async (subCategoryId) => {
        try {
            const response = await networkRequest("DELETE", API_ENDPOINTS.DELETE_CATEGORY, { categoryId: subCategoryId });
            if (response.statusCode === 200) {
                console.log("Sub Category deleted.");
                getAllSubCategory();
            } else {
                console.log("Failed to delete sub category.");
            }
        } catch (error) {
            console.error("Error deleting sub category:", error);
        }
    };

    const itemsPerPage = 6;
    const [currentPage, setCurrentPage] = useState(1);
    const totalPages = Math.ceil(data.length / itemsPerPage);
    const paginatedItems = data.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    return (
        <div className="sub-category-container">
            <h2>Sub Category</h2>

            <div className="add-sub-box">
                <h4>Add New Category</h4>
                <form onSubmit={handleSubmit}>
                    <div className="form-row">
                        <div>
                            <label>Main Category</label>
                            <select
                                className="main-category"
                                value={mainCategory}
                                onChange={(e) => setMainCategory(e.target.value)}
                            >
                                <option value="">Choose Main Category</option>
                                {mainCategories.map((cat) => (
                                    <option key={cat._id} value={cat._id}>
                                        {cat.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label>Sub Category</label>
                            <input
                                className="sub-category"
                                type="text"
                                placeholder="Sub Category"
                                value={subCategory}
                                onChange={(e) => setSubCategory(e.target.value)}
                            />
                        </div>
                        <button type="submit">Submit</button>
                    </div>
                    {error && <p className="error-text">{error}</p>}
                </form>
            </div>

            <div className="all-sub-box">
                <h4>All Category</h4>
                <table>
                    <thead>
                        <tr>
                            <th>Main Category</th>
                            <th>Sub Category</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {paginatedItems.map((item, idx) => (
                            <tr key={idx}>
                                <td>
                                    {mainCategories.find(cat => cat._id === item.mainCategoryId)?.name || "N/A"}
                                </td>
                                <td>{item.name}</td>
                                <td>
                                    <button
                                        className="category-delete-btn"
                                        onClick={() => handleDelete(item._id)}
                                    >
                                        <FaTrash />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {totalPages > 1 && (
                    <div className="pagination">
                        <button
                            disabled={currentPage === 1}
                            onClick={() => setCurrentPage(currentPage - 1)}
                        >
                            {"<"}
                        </button>
                        {Array.from({ length: totalPages }, (_, i) => (
                            <button
                                key={i}
                                className={currentPage === i + 1 ? "active" : ""}
                                onClick={() => setCurrentPage(i + 1)}
                            >
                                {i + 1}
                            </button>
                        ))}
                        <button
                            disabled={currentPage === totalPages}
                            onClick={() => setCurrentPage(currentPage + 1)}
                        >
                            {">"}
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default SubCategory;

