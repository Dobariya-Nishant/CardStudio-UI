import React from 'react';

const colorPalette = [
    "#000000", "#1c1c1c", "#3c3c3c", "#606060", "#808080", "#a0a0a0", "#c0c0c0", "#e0e0e0",
    "#f44336", "#ff5722", "#ff9800", "#ffeb3b", "#4caf50", "#03a9f4", "#673ab7", "#f48fb1",
    "#f8bbd0", "#fce4ec", "#ffe0b2", "#fff9c4", "#dcedc8", "#b3e5fc", "#d1c4e9", "#f3e5f5",
    "#f06292", "#ff7043", "#ffca28", "#c5e1a5", "#80cbc4", "#90caf9", "#ce93d8", "#f50057",
    "#d32f2f", "#8d6e63", "#d4af37", "#4caf50", "#1976d2", "#512da8", "#ec407a", "#bf360c",
    "#6d4c41", "#ffeb3b", "#388e3c", "#1565c0", "#4527a0", "#c2185b", "#4e342e", "#fbc02d",
    "#1b5e20", "#0d47a1", "#311b92", "#880e4f", "#5d4037", "#fdd835", "#2e7d32", "#1a237e",
    "#4a148c", "#ad1457", "#3e2723", "#ffee58", "#1b5e20", "#0d47a1", "#4a148c", "#6a1b9a"
];


const ColorPanel = ({ canvasRef }) => {
    const handleColorChange = (color) => {
        if (canvasRef.current) {
            canvasRef.current.changeColor(color);
        }
    };

    return (
        <>
            <div className="color-picker-container">
                <h4>Color</h4>
                <div className="color-grid">
                    {colorPalette.map((color, index) => (
                        <div
                            key={index}
                            className="color-circle"
                            style={{ backgroundColor: color }}
                            onClick={() => handleColorChange(color)}
                        />
                    ))}
                </div>
            </div>
        </>
    )
}

export default ColorPanel;