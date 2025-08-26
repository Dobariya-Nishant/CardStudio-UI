import React from 'react';
import '../../assets/Admin/Dashboard.css';

const cardData = [
    { title: 'Birthday Cards', count: 50, color: '#fde2e4' },
    { title: 'Thank You Cards', count: 50, color: '#dcd6f7' },
    { title: 'Anniversary Cards', count: 50, color: '#dbf0f1' },
    { title: 'Holidays Cards', count: 50, color: '#fff3cd' },
    { title: 'Get Well Cards', count: 50, color: '#d1f7ff' },
    { title: 'New Baby Cards', count: 50, color: '#ffe2cc' },
    { title: 'Wedding Cards', count: 50, color: '#ffe9e0' },
    { title: 'Congratulation Cards', count: 50, color: '#e6ffe6' },
    { title: 'Party Cards', count: 50, color: '#ffe3e3' },
    { title: 'Holidays Cards', count: 50, color: '#e9d7ff' },
    { title: 'Love Cards', count: 50, color: '#ffc7d1' },
    { title: 'Sympathy Cards', count: 50, color: '#dcd6f7' },
    { title: 'Thinking Of You Card', count: 50, color: '#f6ffcb' },
    { title: 'Good Luck Cards', count: 50, color: '#ffe9cc' },
    { title: 'Apology Cards', count: 50, color: '#ffe3f1' },
];

const Dashboard = () => {
    return (
        <div className="dashboard-wrapper">
            <h2 className="dashboard-title">Dashboard</h2>
            <div className="dashboard-grid">
                {cardData.map((card, index) => (
                    <div
                        key={index}
                        className="dashboard-card"
                        style={{ backgroundColor: card.color }}
                    >
                        <span className="card-title">{card.title}</span>
                        <strong className="card-count">{card.count}</strong>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Dashboard;
