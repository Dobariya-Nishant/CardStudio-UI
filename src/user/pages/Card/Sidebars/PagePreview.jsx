import React from 'react';
import Bcard1 from "../../../../assets/GreetingCard/blankbg.jpg";
import Vector from "../../../../assets/GreetingCard/Vector.png";
import adsimage from "../../../../assets/GreetingCard/ads-image.png";

const PagePreview = () => {
    return (
        <aside className="page-preview">
            <div className="ad-container">
                <img src={adsimage} alt="Ad" className="ad-banner" />
            </div>
            <div className="top-buttons">
                <button className="btn-pages">Pages</button>
                <button className="btn-layers">Layers</button>
            </div>
            <img src={Bcard1} alt="Preview" />
            <div className="btn-add-wrapper">
                <button className="btn-add-page">
                    <img src={Vector} alt="Vector" />
                    Add New Page
                </button>
            </div>
        </aside>
    );
};

export default PagePreview;
