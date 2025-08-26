import React, { useState, useEffect } from "react";
import BringtoFront from "../../../../assets/Admin/CardImages/BringtoFront.png";
import BringForward from "../../../../assets/Admin/CardImages/BringForward.png";
import SendBackward from "../../../../assets/Admin/CardImages/SendBackward.png";
import SendtoBack from "../../../../assets/Admin/CardImages/SendtoBack.png";
import Top from "../../../../assets/Admin/CardImages/Top.png";
import Left from "../../../../assets/Admin/CardImages/Left.png";
import Middle from "../../../../assets/Admin/CardImages/Middle.png";
import Center from "../../../../assets/Admin/CardImages/Center.png";
import Bottom from "../../../../assets/Admin/CardImages/Bottom.png";
import Right from "../../../../assets/Admin/CardImages/Right.png";

const PositionPanel = ({ canvas, selectedObject }) => {
    const [dimensions, setDimensions] = useState({
        width: selectedObject?.width || 100,
        height: selectedObject?.height || 100,
    });

    // useEffect(() => {
    //     if (selectedObject) {
    //         setDimensions({
    //             width: selectedObject.getScaledWidth(),
    //             height: selectedObject.getScaledHeight(),
    //         });
    //     }
    // }, [selectedObject]);

    useEffect(() => {
        if (selectedObject) {
            setDimensions({
                width: selectedObject.getScaledWidth
                    ? selectedObject.getScaledWidth()
                    : selectedObject.width || 100,
                height: selectedObject.getScaledHeight
                    ? selectedObject.getScaledHeight()
                    : selectedObject.height || 100,
            });
        }
    }, [selectedObject]);

    const updateCanvas = () => {
        canvas.renderAll();
    };

    const handleLayerAction = (action) => {
        const active = canvas?.getActiveObject();
        if (!active) return;

        const objects = canvas._objects;
        const index = objects.indexOf(active);

        switch (action) {
            case "BringToFront":
                canvas.remove(active);
                canvas._objects.push(active);
                canvas.setActiveObject(active);
                break;

            case "BringForward":
                if (index !== -1 && index < objects.length - 1) {
                    objects.splice(index, 1);
                    objects.splice(index + 1, 0, active);
                    canvas.setActiveObject(active);
                }
                break;

            case "SendBackward":
                if (index > 0) {
                    objects.splice(index, 1);
                    objects.splice(index - 1, 0, active);
                    canvas.setActiveObject(active);
                }
                break;

            case "SendToBack":
                canvas.remove(active);
                canvas._objects.unshift(active);
                canvas.setActiveObject(active);
                break;

            default:
                break;
        }

        updateCanvas();
    };

    const handleAlign = (align) => {
        if (!canvas || !selectedObject) return;

        switch (align) {
            case "Top":
                selectedObject.top = 0;
                break;
            case "Left":
                selectedObject.left = 0;
                break;
            case "Middle":
                selectedObject.top = (canvas.height - selectedObject.getScaledHeight()) / 2;
                break;
            case "Center":
                selectedObject.left = (canvas.width - selectedObject.getScaledWidth()) / 2;
                break;
            case "Bottom":
                selectedObject.top = canvas.height - selectedObject.getScaledHeight();
                break;
            case "Right":
                selectedObject.left = canvas.width - selectedObject.getScaledWidth();
                break;
            default:
                break;
        }

        selectedObject.setCoords();
        updateCanvas();
    };

    const handleDimensionChange = (e, key) => {
        const value = parseInt(e.target.value, 10);
        if (!selectedObject) return;

        setDimensions((prev) => ({ ...prev, [key]: value }));

        if (key === "width") {
            selectedObject.set("scaleX", value / selectedObject.width);
        } else if (key === "height") {
            selectedObject.set("scaleY", value / selectedObject.height);
        }

        selectedObject.setCoords();
        updateCanvas();
    };

    const layerControls = [
        { img: BringtoFront, label: "Bring to Front", action: "BringToFront" },
        { img: BringForward, label: "Bring Forward", action: "BringForward" },
        { img: SendBackward, label: "Send Backward", action: "SendBackward" },
        { img: SendtoBack, label: "Send to Back", action: "SendToBack" },
    ];

    const alignControls = [
        { img: Top, label: "Top" },
        { img: Left, label: "Left" },
        { img: Middle, label: "Middle" },
        { img: Center, label: "Center" },
        { img: Bottom, label: "Bottom" },
        { img: Right, label: "Right" },
    ];

    return (
        <div className="panel">
            <h4>Layers Position</h4>
            <div className="layer-controls">
                {layerControls.map((item, i) => (
                    <div className="control" key={i} onClick={() => handleLayerAction(item.action)}>
                        <img src={item.img} alt={item.label} />
                        <span>{item.label}</span>
                    </div>
                ))}
            </div>

            <h4>Align to Page</h4>
            <div className="align-controls">
                {alignControls.map((item, i) => (
                    <div className="control" key={i} onClick={() => handleAlign(item.label)}>
                        <img src={item.img} alt={item.label} />
                        <span>{item.label}</span>
                    </div>
                ))}
            </div>

            <div className="dimension-inputs">
                <input
                    type="number"
                    placeholder="Width"
                    value={dimensions.width}
                    onChange={(e) => handleDimensionChange(e, "width")}
                />
                <input
                    type="number"
                    placeholder="Height"
                    value={dimensions.height}
                    onChange={(e) => handleDimensionChange(e, "height")}
                />
            </div>
        </div>
    );
};

export default PositionPanel;
