import React, { useState, useEffect, useRef, useContext } from 'react';
import CanvasWrapper from '../Canvas/CanvasWrapper';
import { FabricImage, Rect } from 'fabric';

import editpicture from "../../../../assets/GreetingCard/editpicture.png";
import filter from "../../../../assets/GreetingCard/filter.png";
import border from "../../../../assets/GreetingCard/border.png";
import Crop from "../../../../assets/GreetingCard/Crop.png";
import Filp from "../../../../assets/GreetingCard/Filp.png"
import BGRemove from "../../../../assets/GreetingCard/BGRemove.png"
import Transparency from "../../../../assets/GreetingCard/Transparency.png"
import Duplicate from "../../../../assets/GreetingCard/Duplicate.png"
import lock from "../../../../assets/GreetingCard/lock.png"
import Delete from "../../../../assets/GreetingCard/Delete.png"
import Animation from "../../../../assets/GreetingCard/animation.png"

import leftarrow from "../../../../assets/leftarrow.png"
import rightarrow from "../../../../assets/rightarrow.png"
import filedownload from "../../../../assets/filedownload.png"
import privieweye from "../../../../assets/privieweye.png"
import { GlobalContext } from '../../../../context/global.state';

const TopbarActions = ({ activeSection, setActiveSection, canvasRef, imageRef }) => {
    const [showFlipPopup, setShowFlipPopup] = useState(false);
    const [showTransparencyPopup, setShowTransparencyPopup] = useState(false);
    const [rotation, setRotation] = useState(0);
    const [opacity, setOpacity] = useState(100);
    const [fontSize, setFontSize] = useState(20);
    const [selectedFont, setSelectedFont] = useState("");
    const [activeText, setActiveText] = useState(null);
    const [activeImage, setActiveImage] = useState(null);

    useEffect(() => {
        const interval = setInterval(() => {
            const active = canvasRef.current?.getActiveObject?.();
            if (active?.type === "i-text") {
                setActiveText(active);
            } else {
                setActiveText(null);
            }
        }, 500);

        return () => clearInterval(interval);
    }, []);

    const handleChangeFont = (fontName) => {
        canvasRef.current?.changeFont(fontName);
    };

    const addText = () => {
        if (canvasRef.current) {
            canvasRef.current.addTextToCanvas();
        }
    };

    const handleFontSize = (change) => {
        const newSize = fontSize + change;
        setFontSize(newSize);
        canvasRef.current?.updateFontSize(change);
    };

    const handleToggleStyle = (style) => {
        canvasRef.current?.toggleStyle(style);
    };

    const handleToggleCase = () => {
        canvasRef.current?.toggleCase();
    };

    const handleCycleTextAlign = () => {
        canvasRef.current?.cycleTextAlign();
    };

    const handleToggleSpacing = () => {
        canvasRef.current?.toggleSpacing();
    };

    const handleSetOpacity = (value) => {
        const val = parseInt(value);
        canvasRef.current?.setOpacity(val / 100);
    };

    const handleDuplicate = () => {
        canvasRef.current?.duplicateActiveText();
    };

    const [isCropping, setIsCropping] = useState(false);
    const [cropRect, setCropRect] = useState(null);

    const handleCropMode = () => {
        const canvas = canvasRef.current?.getCanvas?.();
        if (!canvas || !imageRef) return;

        if (cropRect) {
            canvas.remove(cropRect);
        }

        const rect = new Rect({
            left: imageRef.left + 20,
            top: imageRef.top + 20,
            width: imageRef.width / 2,
            height: imageRef.height / 2,
            fill: 'rgba(0,0,0,0.3)',
            stroke: 'white',
            strokeDashArray: [5, 5],
            hasBorders: true,
            hasControls: true,
            lockRotation: true,
            objectCaching: false,
            selectable: true,
        });

        canvas.add(rect);
        canvas.setActiveObject(rect);
        canvas.renderAll();
        setCropRect(rect);
        setIsCropping(true);

        // canvas.on('object:modified', () => {
        //     if (canvas.getActiveObject() === rect) {
        //         autoApplyCrop(rect);
        //     }
        // });

        const handleDblClick = (e) => {
            const target = e.target;
            if (target === rect) {
                autoApplyCrop(rect);
                canvas.off('mouse:dblclick', handleDblClick);
            }
        };

        canvas.on('mouse:dblclick', handleDblClick);
    };

    const autoApplyCrop = (rect) => {
        const canvas = canvasRef.current?.getCanvas?.();
        if (!canvas || !imageRef || !rect) return;

        const scaleX = imageRef.scaleX || 1;
        const scaleY = imageRef.scaleY || 1;

        const cropX = (rect.left - imageRef.left) / scaleX;
        const cropY = (rect.top - imageRef.top) / scaleY;
        const cropW = rect.width / scaleX;
        const cropH = rect.height / scaleY;

        const originalElement = imageRef.getElement?.() || imageRef._element;
        if (!originalElement) return;

        const canvasEl = document.createElement('canvas');
        canvasEl.width = cropW;
        canvasEl.height = cropH;

        const ctx = canvasEl.getContext('2d');
        ctx.drawImage(
            originalElement,
            cropX, cropY, cropW, cropH,
            0, 0, cropW, cropH
        );
        const croppedDataURL = canvasEl.toDataURL();

        FabricImage.fromURL(croppedDataURL).then((img) => {

            img.set({
                left: imageRef.left,
                top: imageRef.top,
                scaleX: imageRef.scaleX,
                scaleY: imageRef.scaleY,
                selectable: true,
                objectCaching: false,
            });
            canvas.remove(imageRef);
            canvas.remove(rect);
            canvas.add(img);
            canvas.setActiveObject(img);
            canvas.renderAll();
            setIsCropping(false);
            setCropRect(null);
        });
    };

    const handleFlipHorizontal = () => {
        const canvas = canvasRef.current?.getCanvas?.();
        if (!canvas || !imageRef) return;
        imageRef.set('flipX', !imageRef.flipX);
        canvas.renderAll();
    };

    const handleFlipVertical = () => {
        const canvas = canvasRef.current?.getCanvas?.();
        if (!canvas || !imageRef) return;
        imageRef.set('flipY', !imageRef.flipY);
        canvas.renderAll();
    };

    const handleRemoveBackground = () => {
        const canvas = canvasRef.current?.getCanvas?.();
        const activeObject = canvas?.getActiveObject();

        if (!activeObject || activeObject.type !== 'image') {
            alert("Please select an image on canvas.");
            return;
        }
        const updatedURL = removeBackgroundFromImage(activeObject, 100);

        FabricImage.fromURL(updatedURL).then((img) => {
            img.set({
                left: activeObject.left,
                top: activeObject.top,
                scaleX: activeObject.scaleX,
                scaleY: activeObject.scaleY,
                selectable: true,
                objectCaching: false,
            });

            canvas.remove(activeObject);
            canvas.add(img);
            canvas.setActiveObject(img);
            canvas.renderAll();
        }, { crossOrigin: "anonymous" });
    };

    const removeBackgroundFromImage = (fabricImg, tolerance = 100) => {
        const imgElement = fabricImg.getElement?.() || fabricImg._element;
        const canvasEl = document.createElement("canvas");

        canvasEl.width = imgElement.width;
        canvasEl.height = imgElement.height;

        const ctx = canvasEl.getContext("2d");

        ctx.drawImage(imgElement, 0, 0);
        const imgData = ctx.getImageData(0, 0, canvasEl.width, canvasEl.height);

        const data = imgData.data;
        const baseR = data[0], baseG = data[1], baseB = data[2];

        console.log("🎨 Base color matched:", `rgb(${baseR}, ${baseG}, ${baseB})`);
        let removedCount = 0;

        const getDistance = (r, g, b) =>
            Math.sqrt((r - baseR) ** 2 + (g - baseG) ** 2 + (b - baseB) ** 2);

        for (let i = 0; i < data.length; i += 4) {
            const r = data[i], g = data[i + 1], b = data[i + 2];
            const distance = getDistance(r, g, b);
            if (distance < tolerance) {
                data[i + 3] = 0;
                removedCount++;
            }
        }
        console.log("🟢 Total Pixels Processed:", data.length / 4);
        console.log("🎯 Pixels made transparent:", removedCount);
        console.log("🎚️ Tolerance used:", tolerance);
        ctx.putImageData(imgData, 0, 0);

        return canvasEl.toDataURL("image/png");
    };

    const [zoom, setZoom] = useState(1);
    const sliderRef = useRef(null);
    const thumbRef = useRef(null);

    const applyZoom = (value) => {
        if (canvasRef.current) {
            const canvas = canvasRef.current.getCanvas();
            canvas.setZoom(value);
        }
    };

    const handleZoomIn = () => {
        const newZoom = Math.min(3, zoom + 0.1);
        setZoom(newZoom);
        applyZoom(newZoom);
    };

    const handleZoomOut = () => {
        const newZoom = Math.max(0.1, zoom - 0.1);
        setZoom(newZoom);
        applyZoom(newZoom);
    };

    const handleDrag = (e) => {
        const slider = sliderRef.current;
        const rect = slider.getBoundingClientRect();
        const offsetY = e.clientY - rect.top;
        const percent = offsetY / rect.height;
        const newZoom = 3 - percent * 2.9;
        const clampedZoom = Math.max(0.1, Math.min(newZoom, 3));
        setZoom(clampedZoom);
        applyZoom(clampedZoom);
    };

    const handleMouseMove = (e) => {
        if (thumbRef.current?.dragging) {
            handleDrag(e);
        }
    };

    useEffect(() => {
        document.addEventListener("mousemove", handleMouseMove);
        document.addEventListener("mouseup", () => {
            if (thumbRef.current) thumbRef.current.dragging = false;
        });
        return () => {
            document.removeEventListener("mousemove", handleMouseMove);
        };
    }, []);

    const getThumbTop = () => {
        const trackHeight = 80;
        return ((3 - zoom) / 2.9) * trackHeight;
    };

    const { setSaveCanvasTrigger } = useContext(GlobalContext);
    const handleSaveClick = () => {
        if (typeof setSaveCanvasTrigger === "function") {
            setSaveCanvasTrigger((prev) => !prev);
        } else {
            console.error("setSaveCanvasTrigger is not a function");
        }
        //setSaveCanvasTrigger(true);
    };

    return (
        <>
            <main className="editor-canvas">

                <div className="topbar">
                    <div className="topbar-left">
                        <button className="icon-btn arrow"><img src={leftarrow} alt="leftarrow" /></button>
                        <button className="icon-btn arrow"><img src={rightarrow} alt="rightarrow" /></button>
                    </div>
                    <div className="topbar-center">
                        {activeSection === "text" ? (
                            <>
                                <div className="text-toolbar">
                                    <button className="toolbar-btn-brush" onClick={() => canvasRef.current?.changeFont("Alex Brush")}>
                                        Alex Brush
                                    </button>
                                    <button className="toolbar-btn-brush" onClick={addText}>Add Text</button>
                                    <div className="font-size-controls">
                                        <button onClick={() => handleFontSize(-2)}>-</button>
                                        <span>{fontSize}</span>
                                        <button onClick={() => handleFontSize(2)}>+</button>
                                    </div>
                                    <div className="toolbar-buttons">
                                        <button className="toolbar-btn" onClick={() => setActiveSection("color")}>A</button>
                                        <button className="toolbar-btn bold" onClick={() => handleToggleStyle("bold")}>B</button>
                                        <button className="toolbar-btn italic" onClick={() => handleToggleStyle("italic")}>I</button>
                                        <button className="toolbar-btn" onClick={() => handleToggleStyle("underline")}>U</button>
                                        <button className="toolbar-btn" onClick={() => handleToggleStyle("strike")}>S</button>
                                        <button className="toolbar-btn" onClick={handleToggleCase}>Aa</button>
                                        <button className="toolbar-btn" onClick={handleCycleTextAlign}>≡</button>
                                        <button className="toolbar-btn" onClick={handleToggleSpacing}>≡↕</button>
                                    </div>
                                </div>
                            </>
                        ) : (
                            <>
                                <div className="topbar-item" onClick={() => setActiveSection("edit")}>
                                    <img src={editpicture} alt="Edit" />
                                    <span>Edit</span>
                                </div>
                                <div className="topbar-item" onClick={() => setActiveSection("filter")}>
                                    <img src={filter} alt="Filter" />
                                    <span>Filter</span>
                                </div>
                                <div className="topbar-item" onClick={() => setActiveSection("border")}>
                                    <img src={border} alt="Border" />
                                </div>
                                <div className="topbar-item" onClick={handleCropMode}>
                                    <img src={Crop} alt="Crop" />
                                    <span>Crop</span>
                                </div>
                                <div className="topbar-item"
                                    onClick={() => {
                                        setActiveSection("template");
                                        setShowFlipPopup(prev => !prev);
                                    }}
                                >
                                    <img src={Filp} alt="Flip" />
                                    <span>Flip</span>
                                </div>
                                {showFlipPopup && (
                                    <div className="flip-popup">
                                        <div className="flip-actions">
                                            <div className="flip-action" onClick={handleFlipHorizontal}>
                                                <span>⇋</span>
                                                <p>Flip horizontal</p>
                                            </div>
                                            <div className="flip-action" onClick={handleFlipVertical}>
                                                <span>⇅</span>
                                                <p>Flip vertical</p>
                                            </div>
                                        </div>
                                    </div>
                                )}
                                <div className="topbar-item" onClick={handleRemoveBackground}>
                                    <img src={BGRemove} alt="BG Remove" />
                                    <span>BG Remove</span>
                                </div>
                            </>
                        )}

                        {/* <div className="topbar-actions"> */}
                        <div className="topbar-item" onClick={() => setShowTransparencyPopup(prev => !prev)}>
                            <img src={Transparency} alt="Transparency" />
                        </div>
                        {showTransparencyPopup && (
                            <div className="transparency-popup">
                                <label>Transparency</label>
                                <input
                                    type="range"
                                    min="0"
                                    max="100"
                                    value={opacity}
                                    onChange={(e) => {
                                        const val = e.target.value;
                                        setOpacity(val);
                                        handleSetOpacity(val);
                                    }}
                                />
                                <span>{opacity}%</span>
                            </div>
                        )}
                        <div
                            className={`topbar-item ${activeSection === "animation" ? "active-item" : ""}`}
                            onClick={() => {
                                setActiveSection("animation");
                            }}
                        >
                            <img src={Animation} alt="Animation" />
                        </div>
                        <div
                            className={`topbar-item ${activeSection === "effect" ? "active-item" : ""}`}
                            onClick={() => setActiveSection("effect")}
                        >
                            <span>Effect</span>
                        </div>
                        <div
                            className={`topbar-item ${activeSection === "position" ? "active-item" : ""}`}
                            onClick={() => setActiveSection("position")}
                        >
                            <span>Position</span>
                        </div>
                        {activeSection !== "text" && (
                            <div className="topbar-item" onClick={handleDuplicate}>
                                <img src={Duplicate} alt="Duplicate" />
                            </div>
                        )}
                        <div className="topbar-item"><img src={lock} alt="Lock" /></div>
                        <div className="topbar-item"><img src={Delete} alt="Delete" /></div>
                    </div>
                    <div className="topbar-right">
                        <button className="icon-btn fileupload" onClick={handleSaveClick}><img src={filedownload} alt="filedownload" />Save</button>
                        <button className="preview-btn"><img src={privieweye} alt="preview" /> Preview</button>
                        <button className="download-btn">Download</button>
                    </div>
                    {/* </div> */}
                </div>

                <CanvasWrapper selectedFont={selectedFont} ref={canvasRef} />

                <div className="zoom-control">
                    <p>Zoom</p>
                    <button onClick={handleZoomIn}>+</button>
                    <div className="zoom-track" ref={sliderRef}>
                        <div
                            className="zoom-thumb"
                            ref={thumbRef}
                            style={{ top: `${getThumbTop()}px` }}
                            onMouseDown={() => (thumbRef.current.dragging = true)}
                        />
                    </div>
                    <button onClick={handleZoomOut}>−</button>
                </div>
            </main>
        </>
    );
};

export default TopbarActions;