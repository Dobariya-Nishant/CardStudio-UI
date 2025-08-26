import React, { useState } from "react";
import Shadows from "../../../../assets/GreetingCard/Shadows.png";
import Duotone from "../../../../assets/GreetingCard/Duotone.png";
import Blur from "../../../../assets/GreetingCard/Blur.png";
import AutoFocus from "../../../../assets/GreetingCard/AutoFocus.png";
import FaceRetouch from "../../../../assets/GreetingCard/FaceRetouch.png";
import { filters } from 'fabric';

const EditPanel = ({ canvasRef, imageRef }) => {

    const applyEffect = (type) => {
        if (!imageRef || !canvasRef.current) return;
        switch (type) {
            case "Shadows":
                imageRef.shadow = {
                    color: 'rgba(0, 0, 0, 0.6)',
                    blur: 10,
                    offsetX: 10,
                    offsetY: 10
                };
                break;

            case "Duotone":
                imageRef.filters.push(new filters.BlendColor({
                    color: '#552288',
                    mode: 'multiply',
                    alpha: 0.6
                }));
                break;
            case "Blur":
                imageRef.filters.push(new filters.Blur({ blur: 0.3 }));
                break;

            case "Auto Focus":
                imageRef.filters.push(new filters.Blur({ blur: 0.6 }));
                imageRef.filters.push(new filters.Contrast({ contrast: 0.4 }));
                break;

            case "Face Retouch":
                imageRef.filters.push(new filters.Saturation({ saturation: 0.3 }));
                imageRef.filters.push(new filters.Brightness({ brightness: 0.2 }));
                break;
        }

        imageRef.applyFilters();
        if (canvasRef?.current?.renderAll) {
            canvasRef.current.renderAll();
        }
    };

    const [filterValues, setFilterValues] = useState({
        Brightness: 0,
        Contrast: 0,
        Exposure: 0,
        Saturation: 0,
        Tint: 0,
        Temperature: 0,
        "Gaussian Blur": 0,
    });

    const applyFilter = (type, value) => {
        if (!imageRef || !canvasRef.current) return;

        setFilterValues(prev => ({ ...prev, [type]: value }));

        imageRef.filters = imageRef.filters.filter(f => f.type !== type);

        switch (type) {
            case 'Brightness':
                imageRef.filters.push(new filters.Brightness({ brightness: value / 100 }));
                break;
            case 'Contrast':
                imageRef.filters.push(new filters.Contrast({ contrast: value / 100 }));
                break;
            case 'Saturation':
                imageRef.filters.push(new filters.Saturation({ saturation: value / 100 }));
                break;
            case 'Exposure':
                imageRef.filters.push(new filters.Brightness({ brightness: value / 100 }));
                break;
            case 'Tint':
                imageRef.filters.push(new filters.BlendColor({
                    color: '#00f',
                    mode: 'tint',
                    alpha: Math.abs(value / 100)
                }));
                break;
            case 'Temperature':
                imageRef.filters.push(new filters.HueRotation({ rotation: value / 100 }));
                break;
            case 'Gaussian Blur':
                imageRef.filters.push(new filters.Blur({ blur: Math.abs(value) / 100 }));
                break;
        }

        imageRef.applyFilters();
        if (canvasRef?.current?.renderAll) {
            canvasRef.current.renderAll();
        }
    };

    return (
        <div className="edit-effect">
            <h4 className="heading">Edit</h4>
            <div className="effect-section">
                <h5>Effect</h5>
                <div className="effect-icons">
                    <div className="effect-icon" onClick={() => applyEffect("Shadows")}>
                        <img src={Shadows} alt="Shadows" />
                        <p>Shadows</p>
                    </div>
                    <div className="effect-icon" onClick={() => applyEffect("Duotone")}>
                        <img src={Duotone} alt="Duotone" />
                        <p>Duotone</p>
                    </div>
                    <div className="effect-icon" onClick={() => applyEffect("Blur")}>
                        <img src={Blur} alt="Blur" />
                        <p>Blur</p>
                    </div>
                    <div className="effect-icon" onClick={() => applyEffect("Auto Focus")}>
                        <img src={AutoFocus} alt="Auto Focus" />
                        <p>Auto Focus</p>
                    </div>
                    <div className="effect-icon" onClick={() => applyEffect("Face Retouch")}>
                        <img src={FaceRetouch} alt="Face Retouch" />
                        <p>Face Retouch</p>
                    </div>
                </div>
            </div>

            <div className="adjustment-section">
                <h5>Adjustment</h5>
                {Object.keys(filterValues).map((label) => (
                    <div className="slider-group" key={label}>
                        <label className="slider-label">{label}</label>
                        <div className="slider-wrapper">
                            <input
                                type="range"
                                min="-100"
                                max="100"
                                value={filterValues[label]}
                                onChange={(e) =>
                                    applyFilter(label, parseInt(e.target.value))
                                }
                            />
                            <input
                                type="number"
                                min="-100"
                                max="100"
                                value={filterValues[label]}
                                onChange={(e) =>
                                    applyFilter(label, parseInt(e.target.value))
                                }
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default EditPanel;
