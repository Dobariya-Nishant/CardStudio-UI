import React, { useState } from "react";

const BorderPanel = ({ canvas, selectedObject }) => {
    const [borderWeight, setBorderWeight] = useState(1);
    const [cornerRadius, setCornerRadius] = useState(0);

    const borderTypes = [
        { label: "None", type: "none", icon: "⦸" },
        { label: "Solid", type: "solid", icon: "—" },
        { label: "2 Dashed", type: "dashed2", icon: "– –" },
        { label: "3 Dashed", type: "dashed3", icon: "– – –" },
        { label: "Dotted", type: "dotted", icon: "· · ·" },
    ];

    const applyBorderType = (type) => {
        if (!canvas) return;
        if (!selectedObject) return;

        switch (type) {
            case "none":
                selectedObject.set({
                    stroke: null,
                    strokeDashArray: null,
                });
                break;
            case "solid":
                selectedObject.set({
                    stroke: "#000",
                    strokeDashArray: null,
                });
                break;
            case "dashed2":
                selectedObject.set({
                    stroke: "#000",
                    strokeDashArray: [5, 5],
                });
                break;
            case "dashed3":
                selectedObject.set({
                    stroke: "#000",
                    strokeDashArray: [5, 5, 5],
                });
                break;
            case "dotted":
                selectedObject.set({
                    stroke: "#000",
                    strokeDashArray: [1, 3],
                });
                break;
            default:
                break;
        }

        canvas.requestRenderAll();
    };

    const handleBorderWeight = (value) => {
        if (!canvas) return;
        if (!selectedObject) return;

        setBorderWeight(value);
        selectedObject.set("strokeWidth", parseInt(value));
        canvas.requestRenderAll();
    };

    const handleCornerRadius = (value) => {
        if (!canvas) return;
        if (!selectedObject) return;

        setCornerRadius(value);

        if (selectedObject.type === "rect" || selectedObject.type === "image") {
            selectedObject.set({
                rx: value,
                ry: value,
            });
        }

        canvas.requestRenderAll();
    };

    return (
        <div className="sidebar-content border-settings">
            <div className="border-types">
                {borderTypes.map((item, index) => (
                    <div key={index} className="border-option">
                        <button
                            className="border-icon"
                            onClick={() => applyBorderType(item.type)}
                        >
                            {item.icon}
                        </button>
                        <p>{item.label}</p>
                    </div>
                ))}
            </div>

            <div className="border-slider">
                <h4>Border Weight</h4>
                <div className="slider-row">
                    <input
                        type="range"
                        min="0"
                        max="10"
                        value={borderWeight}
                        onChange={(e) => handleBorderWeight(e.target.value)}
                    />
                    <input
                        type="number"
                        min="0"
                        max="10"
                        value={borderWeight}
                        onChange={(e) => handleBorderWeight(e.target.value)}
                    />
                </div>
            </div>

            <div className="border-slider">
                <h4>Corner Rounding</h4>
                <div className="slider-row">
                    <input
                        type="range"
                        min="0"
                        max="50"
                        value={cornerRadius}
                        onChange={(e) => handleCornerRadius(e.target.value)}
                    />
                    <input
                        type="number"
                        min="0"
                        max="50"
                        value={cornerRadius}
                        onChange={(e) => handleCornerRadius(e.target.value)}
                    />
                </div>
            </div>
        </div>
    );
};

export default BorderPanel;
