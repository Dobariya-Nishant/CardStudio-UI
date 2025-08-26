import React, { useState } from "react";
import '../../assets/Admin/TrendingCards.css';
import { FaEye, FaCheck, FaTrash, FaPen } from "react-icons/fa";
import card1 from '../../assets/Admin/card1.png';
import AddCardModal from "./AddCardModal";
import EditCardModal from "./EditCardModal";

const cards = [
    {
        id: 1,
        image: card1,
        name: "A card with a pink flower",
        dateTime: "Oct 13, 2024 10:00 PM",
        category: "Birthday Card"
    },
    {
        id: 2,
        image: card1,
        name: "Blue Color Flat Festa Junina",
        dateTime: "Oct 13, 2024 10:00 PM",
        category: "Fiesta Card"
    },
    {
        id: 3,
        image: card1,
        name: "Hand painted watercolor square",
        dateTime: "Oct 13, 2024 10:00 PM",
        category: "Thank You Card"
    },
    {
        id: 4,
        image: card1,
        name: "Realistic vertical Christmas party",
        dateTime: "Oct 13, 2024 10:00 PM",
        category: "Festival Card"
    }
];

const LatestGreetingCards = () => {

    const [showModal, setShowModal] = useState(false);

    const openModal = () => setShowModal(true);
    const closeModal = () => setShowModal(false);

    const [editCard, setEditCard] = useState(null);

    const handleEditClick = (card) => {
        setEditCard(card);
    };

    return (
        <div className="trending-cards-container">
            <div className="header">
                <h2>Latest Greeting Cards</h2>
            </div>

            <div className="card-table">
                <div className="header">
                    <h3>All Cards Lists</h3>
                    <button className="add-btn" onClick={openModal}>+ Add New</button>
                </div>
                <table>
                    <thead>
                        <tr>
                            <th>Image</th>
                            <th>Cards Name</th>
                            <th>Date & Time</th>
                            <th>Category</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {cards.map((card) => (
                            <tr key={card.id}>
                                <td>
                                    <img src={card.image} alt={card.name} className="card-img" />
                                </td>
                                <td>{card.name}</td>
                                <td>{card.dateTime}</td>
                                <td>{card.category}</td>
                                <td className="action-icons">
                                    <button className="view">
                                        <FaEye />
                                    </button>
                                    <button className="edit" onClick={() => handleEditClick(card)}>
                                        <FaPen />
                                    </button>
                                    <button className="delete">
                                        <FaTrash />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {showModal && <AddCardModal onClose={closeModal} />}

                {editCard && <EditCardModal card={editCard} onClose={() => setEditCard(null)} />}

            </div>
        </div>
    );
};

export default LatestGreetingCards;