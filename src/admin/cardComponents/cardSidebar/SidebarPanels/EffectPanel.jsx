import React, { useState } from 'react';
import { Shadow } from 'fabric';

const EffectPanel = ({ canvas, selectedObject }) => {

    const [selectedEffect, setSelectedEffect] = useState("none");
    const textEffects = [
        { label: "None", style: "none", preview: "" },
        { label: "Shadow", style: "shadow", preview: "AB" },
        { label: "Lift", style: "lift", preview: "AB" },
        { label: "Hollow", style: "hollow", preview: "AB" },
        { label: "Splice", style: "splice", preview: "AB" },
        { label: "Outline", style: "outline", preview: "AB" },
        { label: "Echo", style: "echo", preview: "AB" },
        { label: "Glitch", style: "glitch", preview: "AB" },
        { label: "Neon", style: "neon", preview: "AB" },
        { label: "Background", style: "background", preview: "ABC" },
        // { label: "Curve", style: "curve", preview: "ABCD" },
    ];

    const handleTextEffectClick = (style) => {
        setSelectedEffect(style);
        applyTextEffectToActiveText(style);
    };

    const applyTextEffectToActiveText = (style) => {
        //const canvas = canvasRef.current;
        if (!canvas) return;
        //const activeObject = canvas.current?.getActiveObject?.();
        if (selectedObject && selectedObject.type === "i-text") {
            switch (style) {
                case "none":
                    selectedObject.set({
                        shadow: null,
                        stroke: null,
                        fill: "#000",
                        textBackgroundColor: "",
                        strokeWidth: 0,
                        fontStyle: "normal",
                    });
                    selectedObject.canvas.renderAll();
                    break;
                case "shadow":
                    selectedObject.set({
                        shadow: new Shadow({
                            color: "rgba(0,0,0,0.5)",
                            blur: 5,
                            offsetX: 2,
                            offsetY: 2,
                        }),
                    });
                    selectedObject.canvas.renderAll();
                    break;
                case "lift":
                    selectedObject.set({
                        shadow: new Shadow({
                            color: "#999",
                            blur: 0,
                            offsetX: 1,
                            offsetY: 1,
                        }),
                    });
                    selectedObject.canvas.renderAll();
                    break;
                case "hollow":
                    selectedObject.set({
                        stroke: "#000",
                        strokeWidth: 1,
                        fill: "transparent",
                    });
                    selectedObject.canvas.renderAll();
                    break;
                case "splice":
                    selectedObject.set({
                        shadow: new Shadow({
                            color: "#fff",
                            blur: 0,
                            offsetX: 1,
                            offsetY: 1,
                        }),
                        stroke: "#000",
                        strokeWidth: 1,
                    });
                    selectedObject.canvas.renderAll();
                    break;
                case "outline":
                    selectedObject.set({
                        stroke: "#000",
                        strokeWidth: 2,
                    });
                    selectedObject.canvas.renderAll();
                    break;
                case "echo":
                    selectedObject.set({
                        shadow: new Shadow({
                            color: "#666",
                            blur: 0,
                            offsetX: 3,
                            offsetY: 3,
                        }),
                    });
                    selectedObject.canvas.renderAll();
                    break;
                case "glitch":
                    selectedObject.set({
                        fill: "magenta",
                        shadow: new Shadow({
                            color: "blue",
                            blur: 0,
                            offsetX: -2,
                            offsetY: 0,
                        }),
                    });
                    selectedObject.canvas.renderAll();
                    break;
                case "neon":
                    selectedObject.set({
                        fill: "#f0f",
                        shadow: new Shadow({
                            color: "#f0f",
                            blur: 10,
                            offsetX: 0,
                            offsetY: 0,
                        }),
                    });
                    selectedObject.canvas.renderAll();
                    break;
                case "background":
                    selectedObject.set({
                        textBackgroundColor: "#ccc",
                    });
                    selectedObject.canvas.renderAll();
                    break;
                default:
                    break;
            }
        }
    };
    return (
        <>

            <div className="effect-panel">
                <h4 className="title">Text Effect</h4>
                <div className="effects-grid">
                    {textEffects.map((effect) => (
                        <div
                            key={effect.style}
                            className={`effect-option ${selectedEffect === effect.style ? "active" : ""}`}
                            onClick={() => handleTextEffectClick(effect.style)}
                        >
                            <div className={`preview ${effect.style}`}>{effect.preview}</div>
                            <div className="label">{effect.label}</div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    )
};

export default EffectPanel;
