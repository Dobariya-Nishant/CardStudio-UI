import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import '../../assets/Admin/TrendingCards.css';
import { FaEye, FaCheck, FaTrash, FaPen } from "react-icons/fa";
import card1 from '../../assets/Admin/card1.png';
import API_ENDPOINTS from "../../api/apiConfig";
import { networkRequest } from '../../utils/networkRequest';


const AllCards = () => {
    const navigate = useNavigate();
    const [cardData, setCardData] = useState([]);

    useEffect(() => {
        getAllCards();
    }, []);

    const getAllCards = async () => {
        try {
            const response = await networkRequest("GET", API_ENDPOINTS.GET_ALL_CARD, {}, {}, {});
            if (response.statusCode === 200 || response.statusCode === 201) {
                if (Array.isArray(response.data)) {
                    setCardData(response.data);
                } else {
                    console.error("Unexpected API response format:", response.data);
                }
            }
        } catch (error) {
            console.error("Error fetching card:", error);
        }
    };

    const handleView = (id) => {
        navigate(`/admin/preview/${id}`);
    };

    const handleDelete = async (cardId) => {
        try {
            const response = await networkRequest("DELETE", API_ENDPOINTS.DELETE_CARD, { cardId });
            if (response.statusCode === 200) {
                getAllCards();
            } else {
                console.error("Failed to delete card:", response.message);
            }
        } catch (error) {
            console.error("Error deleting card:", error);
        }
    };

    return (
        <div className="trending-cards-container">
            <div className="header">
                <h2>Cards</h2>
            </div>

            <div className="card-table">
                <div className="header">
                    <h3>All Cards Lists</h3>
                    <Link to="/admin/AddCards" className="add-btn">+ Add New Card</Link>
                </div>
                <table>
                    <thead>
                        <tr>
                            <th>Image</th>
                            <th>Cards Name</th>
                            <th>Created Date & Time</th>
                            <th>Category</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {cardData.length === 0 ? (
                            <tr>
                                <td colSpan="5">No cards found.</td>
                            </tr>
                        ) : (
                            cardData.map((card) => (
                                <tr key={card._id}>
                                    <td>
                                        <img src={card.image} alt={card.name} className="card-img" />
                                    </td>
                                    <td>{card.name}</td>
                                    <td>{new Date(card.createdAt).toLocaleString()}</td>
                                    <td>{card?.mainCategory?.name || "N/A"}</td>
                                    <td className="action-icons">
                                        <button className="view" onClick={() => handleView(card._id)}>
                                            <FaEye />
                                        </button>
                                        <button className="edit approved">
                                            <FaCheck />
                                        </button>
                                        <button className="delete" onClick={() => handleDelete(card._id)}>
                                            <FaTrash />
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AllCards;
