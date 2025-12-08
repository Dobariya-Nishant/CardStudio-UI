import React from "react";

const colorOptions = [
    "#000000", "#1C1C1C", "#383838", "#595959", "#808080", "#A9A9A9", "#D3D3D3", "#EDEDED",
    "#FF4B4B", "#FF6B00", "#FFD700", "#4CAF50", "#00BFFF", "#800080", "#FFB6C1", "#F8E8F8",
    "#FF69B4", "#FFA07A", "#FFFACD", "#98FB98", "#B0E0E6", "#D8BFD8", "#EEE8AA", "#FFD1DC",
    "#DC143C", "#DAA520", "#32CD32", "#1E90FF", "#8A2BE2", "#FF1493", "#FF4500", "#FFD700",
    "#8B4513", "#ADFF2F", "#4169E1", "#6A5ACD", "#C71585", "#5C4033", "#FFC107",
    "#006400", "#191970", "#800000", "#A0522D", "#FFFF00", "#2E8B57", "#000080",
    "#8B008B", "#B22222", "#3D2B1F", "#FFFFE0", "#228B22", "#0047AB", "#4B0082", "#6A0DAD",
    "#E56C6C", "#C1682B", "#E2A747",
];

const ColorPanel = ({ canvas, selectedColor, setSelectedColor, selectedObject }) => {
    const applyColor = (color) => {
        setSelectedColor(color);
        const active = canvas.getActiveObject();
        if (active && active.type === "i-text") {
            active.set("fill", color);
            canvas.requestRenderAll();
        }
    };
    return (
        <div className="sidebar-content color-palette">
            <div className="color-grid">
                {colorOptions.map((color, index) => (
                    <div
                        key={index}
                        className={`color-circle ${selectedColor === color ? 'selected' : ''}`}
                        style={{ backgroundColor: color }}
                        onClick={() => applyColor(color)}
                    />
                ))}
            </div>
        </div>
    );
};

export default ColorPanel;
