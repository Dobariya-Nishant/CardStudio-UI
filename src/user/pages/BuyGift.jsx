import React from "react";
import Footer from "../components/Footer";
import "./BuyGift.css";
import gifttreerightbottom from "../../assets/gifttreerightbottom.png"
import gift1 from "../../assets/BuyGift/gift1.png"
import gift2 from "../../assets/BuyGift/gift2.png"
import gift3 from "../../assets/BuyGift/gift3.png"
import gift4 from "../../assets/BuyGift/gift4.png"
import gift5 from "../../assets/BuyGift/gift5.png"
import gift6 from "../../assets/BuyGift/gift6.png"
import gift7 from "../../assets/BuyGift/gift7.png"
import gift8 from "../../assets/BuyGift/gift8.png"
import gift9 from "../../assets/BuyGift/gift9.png"
import gift10 from "../../assets/BuyGift/gift10.png"
import gift11 from "../../assets/BuyGift/gift11.png"
import gift12 from "../../assets/BuyGift/gift12.png"
import gift13 from "../../assets/BuyGift/gift13.png"
import gift14 from "../../assets/BuyGift/gift14.png"
import gift15 from "../../assets/BuyGift/gift15.png"
import gift16 from "../../assets/BuyGift/gift16.png"

const BuyGift = () => {
    const products = [
        { id: 1, title: "Crochet Flower Bouquet", price: 20.66, img: gift1 },
        { id: 2, title: "Stunning Birthday Combo", price: 63.8, img: gift2 },
        { id: 3, title: "Gorgeous Rose Flowers", price: 120.05, img: gift3 },
        { id: 4, title: "Matching Morse code bracelet", price: 15.2, img: gift4 },
        { id: 5, title: "Warm and Cozy Gift Box", price: 65.78, img: gift5 },
        { id: 6, title: "Birthday Bliss Hamper", price: 18.41, img: gift6 },
        { id: 7, title: "Nuts & Chocolates Birthday Treat", price: 38.48, img: gift7 },
        { id: 8, title: "Refreshing Lilies Bunch", price: 20.03, img: gift8 },
        { id: 9, title: "Personalized Golden Rose", price: 20.78, img: gift9 },
        { id: 10, title: "Handmade Crochet Flowers", price: 3.46, img: gift10 },
        { id: 11, title: "TOTK Resin Wood Night Light", price: 98.59, img: gift11 },
        { id: 12, title: "Watercolor Birth Flower Print", price: 60.69, img: gift12 },
        { id: 13, title: "Birth Flower Disc Necklace", price: 45.81, img: gift13 },
        { id: 14, title: "Custom Cat Keychain", price: 14.3, img: gift14 },
        { id: 15, title: "Custom Pet Mug", price: 16.06, img: gift15 },
        { id: 16, title: "Personalized Double Chocolate Cake", price: 60.03, img: gift16 },
    ];

    return (
        <>

            {/* Header */}
            <div className="container">
                <div className="buygift-header">
                    <h1>BUY A GIFT</h1>
                    <p>Home &gt; Buy A Gift</p>
                </div>

                <img src={gifttreerightbottom} alt="Leaf" className="gifttreerightbottom" />
                {/* Filters */}
                <div className="filters-dropdown">
                    <select>
                        <option>Category</option>
                    </select>
                    <select>
                        <option>Price</option>
                    </select>
                    <select>
                        <option>Sort by</option>
                    </select>
                </div>
            </div>
            <div className="buygift-container">
                {/* Product Grid */}
                <div className="product-grid">
                    {products.map((p) => (
                        <div key={p.id} className="product-card">
                            <img src={p.img} alt={p.title} />
                            <h3>{p.title}</h3>
                            <p>${p.price.toFixed(2)}</p>
                        </div>
                    ))}
                </div>

                {/* Pagination */}
                <div className="pagination">
                    <button className="active">1</button>
                    <button>2</button>
                </div>
            </div>

            <Footer />
        </>
    );
};

export default BuyGift;
