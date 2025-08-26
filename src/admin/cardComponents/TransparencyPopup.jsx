import React from "react";

const TransparencyPopup = ({ transparencyValue, setTransparencyValue, onClose }) => {
    return (
        <div className="transparency-popups">
            <button className="popup-close" onClick={onClose}>×</button>
            <label>Transparency</label>
            <input
                type="range"
                min={0}
                max={100}
                value={transparencyValue}
                onChange={(e) => setTransparencyValue(Number(e.target.value))}
            />
            <span>{transparencyValue}%</span>
        </div>
    );
};

export default TransparencyPopup;

