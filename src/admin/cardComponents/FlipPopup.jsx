import React from "react";
const FlipPopup = ({ canvas, onClose }) => {
    const handleFlipHorizontal = () => {
        const activeObject = canvas?.getActiveObject();
        if (activeObject) {
            activeObject.set("flipX", !activeObject.flipX);
            canvas.requestRenderAll();
        }
    };

    const handleFlipVertical = () => {
        const activeObject = canvas?.getActiveObject();
        if (activeObject) {
            activeObject.set("flipY", !activeObject.flipY);
            canvas.requestRenderAll();
        }
    };
    return (
        <div className="flips-popups">
            <button className="popup-close" onClick={onClose}>×</button>
            <div className="flips-options" onClick={handleFlipHorizontal}>
                ↔ Flip horizontal
            </div>
            <div className="flips-options" onClick={handleFlipVertical}>
                ↕ Flip vertical
            </div>
        </div>
    );
};

export default FlipPopup;

