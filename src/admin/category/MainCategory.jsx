import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../../assets/Admin/MainCategory.css";
import { FaTrash } from "react-icons/fa";
import API_ENDPOINTS from "../../api/apiConfig";
import { networkRequest } from '../../utils/networkRequest';

const MainCategory = () => {
    const navigate = useNavigate();
    const [name, setName] = useState("");
    const [categories, setCategories] = useState([]);
    const [error, setError] = useState("");

    useEffect(() => {
        getAllCategory();
    }, []);

    const getAllCategory = async () => {
        try {
            const response = await networkRequest("GET", API_ENDPOINTS.GET_ALL_CATEGORY, {}, {}, { type: "main" });
            console.log("API Response:", response);
            if (response.statusCode === 200) {
                if (Array.isArray(response.data)) {
                    setCategories(response.data);
                } else if (Array.isArray(response.data.category)) {
                    setCategories(response.data.category);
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

    const [formData, setFormData] = useState({
        name: ""
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!name.trim()) {
            setError("Category name is required.");
            return;
        }

        setError("");
        try {
            const formData = new FormData();
            formData.append("name", name.trim());
            formData.append("type", "main");

            const response = await networkRequest("POST", API_ENDPOINTS.CREATE_CATEGORY, formData);

            if (response.statusCode === 200 || response.statusCode === 201) {
                console.log("Category created successfully!");
                setName("");
                getAllCategory();
            } else {
                console.error("Failed to create category", response);
            }
        } catch (error) {
            console.error("Error adding category:", error);
        }
    };

    const handleDelete = async (categoryId) => {
        try {
            const response = await networkRequest("DELETE", API_ENDPOINTS.DELETE_CATEGORY, { categoryId });
            if (response.statusCode === 200) {
                console.log("Category deleted successfully!");
                getAllCategory();
            } else {
                console.error("Failed to delete category:", response.message);
            }
        } catch (error) {
            console.error("Error deleting category:", error);
        }
    };

    const itemsPerPage = 6;
    const [currentPage, setCurrentPage] = useState(1);
    const totalPages = Math.ceil(categories.length / itemsPerPage);
    const paginatedItems = categories.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    return (
        <div className="main-category-container">
            <h2>Main Category</h2>

            <div className="add-category-box">
                <h4>Add New Category</h4>
                <form onSubmit={handleSubmit}>
                    <label>Main Category</label>
                    <div className="input-group">
                        <input
                            type="text"
                            value={name}
                            placeholder="Enter Main Category"
                            onChange={(e) => setName(e.target.value)}

                        />
                        {error && <p className="error-text">{error}</p>}
                        <button type="submit">Submit</button>
                    </div>
                </form>
            </div>

            <div className="all-category-box">
                <h4>All Category</h4>
                <table>
                    <thead>
                        <tr>
                            <th>Main Category</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {paginatedItems.map((cat, index) => (
                            <tr key={index}>
                                <td>{cat.name}</td>
                                <td>
                                    <button className="category-delete-btn" onClick={() => handleDelete(cat._id)}>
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
                            onClick={() => setCurrentPage((prev) => prev - 1)}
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
                            onClick={() => setCurrentPage((prev) => prev + 1)}
                        >
                            {">"}
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default MainCategory;
