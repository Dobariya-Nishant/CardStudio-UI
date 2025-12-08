import React, { useState } from 'react';
import { Shadow, Group } from 'fabric';

const EffectPanel = ({ canvasRef }) => {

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
        //{ label: "Curve", style: "curve", preview: "ABCD" },
    ];

    const createCurvedTextGroup = (canvasRef, activeObject) => {
        const canvas = canvasRef.current;
        const text = activeObject.text;
        if (!text) return;

        const radius = 120;
        const startAngle = -90;
        const angleStep = 180 / text.length;

        const chars = [];
        for (let i = 0; i < text.length; i++) {
            const char = text[i];
            const angle = startAngle + i * angleStep;
            const rad = (angle * Math.PI) / 180;

            const x = radius * Math.cos(rad);
            const y = radius * Math.sin(rad);

            const letter = new Text(char, {
                left: x,
                top: y,
                fontSize: activeObject.fontSize,
                fontFamily: activeObject.fontFamily,
                fill: activeObject.fill,
                originX: "center",
                originY: "center",
                angle: angle + 90,
            });

            chars.push(letter);
        }

        const curvedGroup = new Group(chars, {
            left: activeObject.left,
            top: activeObject.top,
            originX: "center",
            originY: "center",
        });

        canvas.remove(activeObject);
        canvas.add(curvedGroup);
        canvas.setActiveObject(curvedGroup);
        canvas.renderAll();
    };

    const handleTextEffectClick = (style) => {
        setSelectedEffect(style);
        applyTextEffectToActiveText(style);
    };

    const applyTextEffectToActiveText = (style) => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const activeObject = canvasRef.current?.getActiveObject?.();
        if (activeObject && activeObject.type === "i-text") {
            switch (style) {
                case "none":
                    activeObject.set({
                        shadow: null,
                        stroke: null,
                        fill: "#000",
                        textBackgroundColor: "",
                        strokeWidth: 0,
                        fontStyle: "normal",
                    });
                    activeObject.canvas.renderAll();
                    break;
                case "shadow":
                    activeObject.set({
                        shadow: new Shadow({
                            color: "rgba(0,0,0,0.5)",
                            blur: 5,
                            offsetX: 2,
                            offsetY: 2,
                        }),
                    });
                    activeObject.canvas.renderAll();
                    break;
                case "lift":
                    activeObject.set({
                        shadow: new Shadow({
                            color: "#999",
                            blur: 0,
                            offsetX: 1,
                            offsetY: 1,
                        }),
                    });
                    activeObject.canvas.renderAll();
                    break;
                case "hollow":
                    activeObject.set({
                        stroke: "#000",
                        strokeWidth: 1,
                        fill: "transparent",
                    });
                    activeObject.canvas.renderAll();
                    break;
                case "splice":
                    activeObject.set({
                        shadow: new Shadow({
                            color: "#fff",
                            blur: 0,
                            offsetX: 1,
                            offsetY: 1,
                        }),
                        stroke: "#000",
                        strokeWidth: 1,
                    });
                    activeObject.canvas.renderAll();
                    break;
                case "outline":
                    activeObject.set({
                        stroke: "#000",
                        strokeWidth: 2,
                    });
                    activeObject.canvas.renderAll();
                    break;
                case "echo":
                    activeObject.set({
                        shadow: new Shadow({
                            color: "#666",
                            blur: 0,
                            offsetX: 3,
                            offsetY: 3,
                        }),
                    });
                    activeObject.canvas.renderAll();
                    break;
                case "glitch":
                    activeObject.set({
                        fill: "magenta",
                        shadow: new Shadow({
                            color: "blue",
                            blur: 0,
                            offsetX: -2,
                            offsetY: 0,
                        }),
                    });
                    activeObject.canvas.renderAll();
                    break;
                case "neon":
                    activeObject.set({
                        fill: "#f0f",
                        shadow: new Shadow({
                            color: "#f0f",
                            blur: 10,
                            offsetX: 0,
                            offsetY: 0,
                        }),
                    });
                    activeObject.canvas.renderAll();
                    break;
                case "background":
                    activeObject.set({
                        textBackgroundColor: "#ccc",
                    });
                    activeObject.canvas.renderAll();
                    break;
                // case "curve":
                //     createCurvedTextGroup(canvasRef, activeObject);
                //     break;
                default:
                    break;
            }
            //activeObject.canvas.renderAll();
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
