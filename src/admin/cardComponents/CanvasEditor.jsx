import React from "react";

const CanvasEditor = ({ canvasRef, onSave }) => {
    return (
        <div className="canvas-area">
            <div className="canvas-editor">
                <canvas id="card-canvas" ref={canvasRef}></canvas>
            </div>
            <div className="save-button">
                <button onClick={onSave}>Save Change</button>
            </div>
        </div>
    );
};

export default CanvasEditor;

