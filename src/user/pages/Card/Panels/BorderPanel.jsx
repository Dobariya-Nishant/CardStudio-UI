
import Bordernone from '../../../../assets/GreetingCard/bordernone.png';
import solid from '../../../../assets/GreetingCard/solid.png';
import Twodashed from '../../../../assets/GreetingCard/twodashed.png';
import Threedashed from '../../../../assets/GreetingCard/threedashed.png';
import dotted from '../../../../assets/GreetingCard/dotted.png';
import { useInsertionEffect, useState } from "react";
import { Rect } from 'fabric';

const BorderPanel = ({ canvasRef, imageRef }) => {
    const [borderWeight, setBorderWeight] = useState(0);
    const [cornerRadius, setCornerRadius] = useState(0);

    const applyBorderStyle = (style) => {
        if (!canvasRef?.current || !imageRef) return;

        switch (style) {
            case "None":
                imageRef.set({ stroke: null, strokeDashArray: null });
                break;
            case "Solid":
                imageRef.set({ stroke: 'black', strokeDashArray: null });
                break;
            case "2 Dashed":
                imageRef.set({ stroke: 'black', strokeDashArray: [5, 5] });
                break;
            case "3 Dashed":
                imageRef.set({ stroke: 'black', strokeDashArray: [10, 5, 2, 5] });
                break;
            case "Dotted":
                imageRef.set({ stroke: 'black', strokeDashArray: [2, 2] });
                break;
            default:
                break;
        }
        if (canvasRef?.current?.renderAll) {
            canvasRef.current.renderAll();
        }
    };

    const updateStrokeWidth = (value) => {
        const val = parseInt(value, 10);
        setBorderWeight(val);
        if (!canvasRef?.current || !imageRef) return;
        imageRef.set({ strokeWidth: val });
        if (canvasRef?.current?.renderAll) {
            canvasRef.current.renderAll();
        }
    };


    const updateCornerRadius = (value) => {
        const val = parseInt(value, 10);
        setCornerRadius(val);
        if (!canvasRef?.current || !imageRef) return;

        const rect = new Rect({
            rx: val,
            ry: val,
            width: imageRef.width,
            height: imageRef.height,
            left: imageRef.left,
            top: imageRef.top,
            originX: 'center',
            originY: 'center',
        });

        imageRef.set({ clipPath: rect });
        if (canvasRef?.current?.renderAll) {
            canvasRef.current.renderAll();
        }
    };

    return (
        <div className="border-panel">
            <h4 className="heading">Border</h4>
            <div className="border-types">
                {[
                    { label: "None", icon: Bordernone },
                    { label: "Solid", icon: solid },
                    { label: "2 Dashed", icon: Twodashed },
                    { label: "3 Dashed", icon: Threedashed },
                    { label: "Dotted", icon: dotted },
                ].map(({ label, icon }) => (
                    <div className="border-option" key={label} onClick={() => applyBorderStyle(label)}>
                        <div className="border-icon">
                            <img src={icon} alt={label} />
                        </div>
                        <span className="border-label">{label}</span>
                    </div>
                ))}
            </div>

            <div className="border-control">
                <label>Border Weight</label>
                <div className="slider-group">
                    <input
                        type="range"
                        min="0"
                        max="50"
                        value={borderWeight}
                        onChange={(e) => updateStrokeWidth(e.target.value)}
                    />
                    <input
                        type="number"
                        value={borderWeight}
                        onChange={(e) => updateStrokeWidth(e.target.value)}
                    />
                </div>
            </div>

            <div className="corner-control">
                <h5>Corner</h5>
                <label>Corner Rounding</label>
                <div className="slider-group">
                    <input
                        type="range"
                        min="0"
                        max="100"
                        value={cornerRadius}
                        onChange={(e) => updateCornerRadius(e.target.value)}
                    />
                    <input
                        type="number"
                        value={cornerRadius}
                        onChange={(e) => updateCornerRadius(e.target.value)}
                    />
                </div>
            </div>
        </div>

        // <div className="border-panel">
        //     <h4 className="heading">Border</h4>
        //     <div className="border-types">
        //         {[
        //             { label: "None", icon: Bordernone },
        //             { label: "Solid", icon: solid },
        //             { label: "2 Dashed", icon: Twodashed },
        //             { label: "3 Dashed", icon: Threedashed },
        //             { label: "Dotted", icon: dotted },
        //         ].map(({ label, icon }) => (
        //             <div className="border-option" key={label}>
        //                 <div className="border-icon">
        //                     <img src={icon} alt={label} />
        //                 </div>
        //                 <span className="border-label">{label}</span>
        //             </div>
        //         ))}
        //     </div>
        //     <div className="border-control">
        //         <label>Border Weight</label>
        //         <div className="slider-group">
        //             <input type="range" min="0" max="100" defaultValue="0" />
        //             <input type="number" defaultValue="0" />
        //         </div>
        //     </div>
        //     <div className="corner-control">
        //         <h5>Corner</h5>
        //         <label>Corner Rounding</label>
        //         <div className="slider-group">
        //             <input type="range" min="0" max="100" defaultValue="0" />
        //             <input type="number" defaultValue="0" />
        //         </div>
        //     </div>
        // </div>
    );
};

export default BorderPanel;
