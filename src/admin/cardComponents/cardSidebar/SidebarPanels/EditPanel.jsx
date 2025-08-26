import React, { useState } from "react";
import Shadows from "../../../../assets/GreetingCard/Shadows.png";
import Duotone from "../../../../assets/GreetingCard/Duotone.png";
import Blur from "../../../../assets/GreetingCard/Blur.png";
import AutoFocus from "../../../../assets/GreetingCard/AutoFocus.png";
import FaceRetouch from "../../../../assets/GreetingCard/FaceRetouch.png";
import { filters } from "fabric";

const EditPanel = ({ canvas, selectedObject }) => {
    const [filterValues, setFilterValues] = useState({
        Brightness: 0,
        Contrast: 0,
        Exposure: 0,
        Saturation: 0,
        Tint: 0,
        Temperature: 0,
        "Gaussian Blur": 0,
    });

    const applyEffect = (type) => {
        if (!canvas) return;
        if (selectedObject?.type !== 'image') {
            console.log("Select an image to apply effects.");
            return;
        }

        const activeObj = canvas.getActiveObject();
        if (!activeObj || activeObj.type !== "image") {
            alert("Select an image to apply effects.");
            return;
        }

        if (!selectedObject.filters) {
            selectedObject.filters = [];
            console.log(selectedObject.filters);
        }

        selectedObject.filters.length = 0;

        switch (type) {

            case "Shadows":
                selectedObject.shadow = {
                    color: "rgba(0, 0, 0, 0.6)",
                    blur: 10,
                    offsetX: 10,
                    offsetY: 10,
                };
                break;

            case "Duotone":
                selectedObject.filters.push(
                    new filters.BlendColor({
                        color: "#552288",
                        mode: "multiply",
                        alpha: 0.6,
                    })
                );
                break;

            case "Blur":
                selectedObject.filters.push(new filters.Blur({ blur: 0.3 }));
                break;

            case "Auto Focus":
                selectedObject.filters.push(new filters.Blur({ blur: 0.6 }));
                selectedObject.filters.push(new filters.Contrast({ contrast: 0.4 }));
                break;

            case "Face Retouch":
                selectedObject.filters.push(
                    new filters.Saturation({ saturation: 0.3 })
                );
                selectedObject.filters.push(
                    new filters.Brightness({ brightness: 0.2 })
                );
                break;
        }

        selectedObject.applyFilters();
        canvas.renderAll();
    };

    const applyFilter = (type, value) => {
        if (!canvas) return;

        if (selectedObject?.type !== 'image') {
            alert("Select an image to apply effects.");
            return;
        }

        setFilterValues((prev) => ({
            ...prev,
            [type]: value,
        }));

        if (!selectedObject.filters) {
            selectedObject.filters = [];
        }

        selectedObject.filters.length = 0;
        switch (type) {
            case "Brightness":
                selectedObject.filters.push(
                    new filters.Brightness({ brightness: value / 100 })
                );
                break;

            case "Contrast":
                selectedObject.filters.push(
                    new filters.Contrast({ contrast: value / 100 })
                );
                break;

            case "Saturation":
                selectedObject.filters.push(
                    new filters.Saturation({ saturation: value / 100 })
                );
                break;

            case "Exposure":
                selectedObject.filters.push(
                    new filters.Brightness({ brightness: value / 100 })
                );
                break;

            case "Tint":
                selectedObject.filters.push(
                    new filters.BlendColor({
                        color: "#00f",
                        mode: "tint",
                        alpha: Math.abs(value / 100),
                    })
                );
                break;

            case "Temperature":
                selectedObject.filters.push(
                    new filters.HueRotation({ rotation: value / 100 })
                );
                break;

            case "Gaussian Blur":
                selectedObject.filters.push(
                    new filters.Blur({ blur: Math.abs(value) / 100 })
                );
                break;
        }

        selectedObject.applyFilters();
        canvas.renderAll();
    };

    return (
        <div className="effects-panel">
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
                                    applyFilter(label, parseInt(e.target.value, 10))
                                }
                            />
                            <input
                                type="number"
                                min="-100"
                                max="100"
                                value={filterValues[label]}
                                onChange={(e) =>
                                    applyFilter(label, parseInt(e.target.value, 10))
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


// import React, { useState } from "react";
// import Shadows from "../../../../assets/GreetingCard/Shadows.png";
// import Duotone from "../../../../assets/GreetingCard/Duotone.png";
// import Blur from "../../../../assets/GreetingCard/Blur.png";
// import AutoFocus from "../../../../assets/GreetingCard/AutoFocus.png";
// import FaceRetouch from "../../../../assets/GreetingCard/FaceRetouch.png";
// import { filters } from "fabric";

// const EditPanel = ({ canvas }) => {
//     const [filterValues, setFilterValues] = useState({
//         Brightness: 0,
//         Contrast: 0,
//         Exposure: 0,
//         Saturation: 0,
//         Tint: 0,
//         Temperature: 0,
//         "Gaussian Blur": 0,
//     });


//     const applyEffect = (type) => {
//         if (!canvas) return;
//         const activeObj = canvas.getActiveObject();

//         console.log("activeObj.type", activeObj.type)

//         if (!activeObj || activeObj.type !== "image") {
//             alert("Select an image to apply effects.");
//             return;
//         }

//         activeObj.filters = [];

//         switch (type) {
//             // case "Shadows":
//             //     activeObj.shadow = {
//             //         color: "rgba(0, 0, 0, 0.6)",
//             //         blur: 10,
//             //         offsetX: 10,
//             //         offsetY: 10,
//             //     };
//             //     break;

//             case "Duotone":
//                 activeObj.filters.push(
//                     new filters.BlendColor({
//                         color: "#552288",
//                         mode: "multiply",
//                         alpha: 0.6,
//                     })
//                 );
//                 break;

//             case "Blur":
//                 activeObj.filters.push(new filters.Blur({ blur: 0.3 }));
//                 break;

//             case "Auto Focus":
//                 activeObj.filters.push(new filters.Blur({ blur: 0.6 }));
//                 activeObj.filters.push(new filters.Contrast({ contrast: 0.4 }));
//                 break;

//             case "Face Retouch":
//                 activeObj.filters.push(new filters.Saturation({ saturation: 0.3 }));
//                 activeObj.filters.push(new filters.Brightness({ brightness: 0.2 }));
//                 break;
//         }
//         activeObj.applyFilters();
//         canvas.renderAll();
//     };

//     const applyFilter = (type, value) => {
//         if (!canvas) return;
//         const activeObj = canvas.getActiveObject();

//         if (!activeObj || activeObj.type !== "image") {
//             alert("Select an image to apply effects.");
//             return;
//         }

//         setFilterValues((prev) => ({
//             ...prev,
//             [type]: value,
//         }));

//         activeObj.filters = [];

//         switch (type) {
//             case "Brightness":
//                 activeObj.filters.push(new filters.Brightness({ brightness: value / 100 }));
//                 break;

//             case "Contrast":
//                 activeObj.filters.push(new filters.Contrast({ contrast: value / 100 }));
//                 break;

//             case "Saturation":
//                 activeObj.filters.push(new filters.Saturation({ saturation: value / 100 }));
//                 break;

//             case "Exposure":
//                 activeObj.filters.push(new filters.Brightness({ brightness: value / 100 }));
//                 break;

//             case "Tint":
//                 activeObj.filters.push(
//                     new filters.BlendColor({
//                         color: "#00f",
//                         mode: "tint",
//                         alpha: Math.abs(value / 100),
//                     })
//                 );
//                 break;

//             case "Temperature":
//                 activeObj.filters.push(new filters.HueRotation({ rotation: value / 100 }));
//                 break;

//             case "Gaussian Blur":
//                 activeObj.filters.push(new filters.Blur({ blur: Math.abs(value) / 100 }));
//                 break;
//         }
//         activeObj.applyFilters();
//         canvas.renderAll();

//     };

//     return (
//         <div className="effects-panel">
//             <div className="effect-section">
//                 <h5>Effect</h5>
//                 <div className="effect-icons">
//                     <div className="effect-icon" onClick={() => applyEffect("Shadows")}>
//                         <img src={Shadows} alt="Shadows" />
//                         <p>Shadows</p>
//                     </div>
//                     <div className="effect-icon" onClick={() => applyEffect("Duotone")}>
//                         <img src={Duotone} alt="Duotone" />
//                         <p>Duotone</p>
//                     </div>
//                     <div className="effect-icon" onClick={() => applyEffect("Blur")}>
//                         <img src={Blur} alt="Blur" />
//                         <p>Blur</p>
//                     </div>
//                     <div className="effect-icon" onClick={() => applyEffect("Auto Focus")}>
//                         <img src={AutoFocus} alt="Auto Focus" />
//                         <p>Auto Focus</p>
//                     </div>
//                     <div className="effect-icon" onClick={() => applyEffect("Face Retouch")}>
//                         <img src={FaceRetouch} alt="Face Retouch" />
//                         <p>Face Retouch</p>
//                     </div>
//                 </div>
//             </div>

//             <div className="adjustment-section">
//                 <h5>Adjustment</h5>
//                 {Object.keys(filterValues).map((label) => (
//                     <div className="slider-group" key={label}>
//                         <label className="slider-label">{label}</label>
//                         <div className="slider-wrapper">
//                             <input
//                                 type="range"
//                                 min="-100"
//                                 max="100"
//                                 value={filterValues[label]}
//                                 onChange={(e) => applyFilter(label, parseInt(e.target.value, 10))}
//                             />
//                             <input
//                                 type="number"
//                                 min="-100"
//                                 max="100"
//                                 value={filterValues[label]}
//                                 onChange={(e) => applyFilter(label, parseInt(e.target.value, 10))}
//                             />
//                         </div>
//                     </div>
//                 ))}
//             </div>
//         </div>
//     );
// };

// export default EditPanel;