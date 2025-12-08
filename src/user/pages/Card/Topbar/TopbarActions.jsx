import React, { useState, useEffect, useRef, useContext } from 'react';
import { useParams } from "react-router-dom";
import API_ENDPOINTS from "../../../../api/apiConfig";
import { networkRequest } from "../../../../utils/networkRequest";
import CanvasWrapper from '../Canvas/CanvasWrapper';
import { FabricImage, Rect, IText, filters, Circle, Triangle, Line, Ellipse, Polygon, Path, Group } from 'fabric';
import WebFont from "webfontloader";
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
import "../Topbar/PriviewImage.css";
import DownloadPopup from "./DownloadPopup";

const TopbarActions = ({ activeSection, setActiveSection, canvasRef, imageRef, cardData }) => {
    const [showFlipPopup, setShowFlipPopup] = useState(false);
    const [showTransparencyPopup, setShowTransparencyPopup] = useState(false);
    const [rotation, setRotation] = useState(0);
    const [opacity, setOpacity] = useState(100);
    const [fontSize, setFontSize] = useState(20);
    const [selectedFont, setSelectedFont] = useState("");
    const [activeText, setActiveText] = useState(null);
    const [activeImage, setActiveImage] = useState(null);
    const { id } = useParams();

    function loadFont(fontFamily) {
        return new Promise((resolve, reject) => {
            if (!fontFamily) return resolve();
            WebFont.load({
                google: { families: [fontFamily] },
                active: resolve,
                inactive: reject,
            });
        });
    }

    useEffect(() => {
        const jsonToFabricFilter = (f) => {
            const map = {
                Brightness: () => new filters.Brightness({ brightness: f.brightness }),
                Contrast: () => new filters.Contrast({ contrast: f.contrast }),
                Saturation: () => new filters.Saturation({ saturation: f.saturation }),
                Blur: () => new filters.Blur({ blur: f.blur }),
                BlendColor: () => new filters.BlendColor({ color: f.color, mode: f.mode, alpha: f.alpha }),
            };
            return map[f.type]?.();
        };

        const loadObject = async (obj, canvas) => {
            if (obj.type === "IText") {
                await loadFont(obj.fontFamily);
                const text = await IText.fromObject(obj);
                canvas.add(text);
            }

            if (obj.type === "image" || obj.type === "Image") {
                const imageUrl = obj.url || obj.src;
                if (!imageUrl) return;

                const img = await FabricImage.fromURL(imageUrl, { crossOrigin: "anonymous" });
                img.set(obj);

                if (obj.filters?.length) {
                    img.filters = obj.filters.map(jsonToFabricFilter).filter(Boolean);
                    img.applyFilters();
                }
                canvas.add(img);
            }

            if (obj.type === "Shape") {
                let shape;

                switch (obj.subType) {
                    case "Rect":
                        shape = new Rect({
                            left: obj.left,
                            top: obj.top,
                            width: obj.width,
                            height: obj.height,
                            rx: obj.rx || 0,
                            ry: obj.ry || 0,
                            fill: obj.fill || "transparent",
                            stroke: obj.stroke,
                            strokeWidth: obj.strokeWidth || 1,
                            angle: obj.angle || 0,
                            scaleX: obj.scaleX || 1,
                            scaleY: obj.scaleY || 1,
                            opacity: obj.opacity ?? 1,
                        });
                        break;

                    case "Circle":
                        shape = new Circle({
                            left: obj.left,
                            top: obj.top,
                            radius: obj.radius || 50,
                            startAngle: obj.startAngle || 0,
                            endAngle: obj.endAngle || 2 * Math.PI,
                            fill: obj.fill,
                            stroke: obj.stroke,
                            strokeWidth: obj.strokeWidth || 1,
                            angle: obj.angle || 0,
                            scaleX: obj.scaleX || 1,
                            scaleY: obj.scaleY || 1,
                            opacity: obj.opacity ?? 1,
                        });
                        break;

                    case "Triangle":
                        shape = new Triangle({
                            left: obj.left,
                            top: obj.top,
                            width: obj.width,
                            height: obj.height,
                            fill: obj.fill,
                            stroke: obj.stroke,
                            strokeWidth: obj.strokeWidth || 1,
                            angle: obj.angle || 0,
                            scaleX: obj.scaleX || 1,
                            scaleY: obj.scaleY || 1,
                            opacity: obj.opacity ?? 1,
                        });
                        break;

                    case "Polygon":
                        shape = new Polygon(obj.points || [], {
                            left: obj.left,
                            top: obj.top,
                            fill: obj.fill,
                            stroke: obj.stroke,
                            strokeWidth: obj.strokeWidth || 1,
                            angle: obj.angle || 0,
                            scaleX: obj.scaleX || 1,
                            scaleY: obj.scaleY || 1,
                            opacity: obj.opacity ?? 1,
                        });
                        break;

                    case "Path":
                        shape = new Path(obj.path, {
                            left: obj.left,
                            top: obj.top,
                            fill: obj.fill,
                            stroke: obj.stroke,
                            strokeWidth: obj.strokeWidth || 1,
                            angle: obj.angle || 0,
                            scaleX: obj.scaleX || 1,
                            scaleY: obj.scaleY || 1,
                            opacity: obj.opacity ?? 1,
                        });
                        break;

                    default:
                        console.warn("Unknown Shape subtype:", obj.subType);
                }

                if (shape) {
                    canvas.add(shape);
                }
            }

            if (obj.type === "Line") {
                const line = new Line([obj.x1, obj.y1, obj.x2, obj.y2], {
                    left: obj.left,
                    top: obj.top,
                    stroke: obj.stroke || "black",
                    strokeWidth: obj.strokeWidth || 2,
                    strokeDashArray: obj.strokeDashArray || null,
                    angle: obj.angle || 0,
                    scaleX: obj.scaleX || 1,
                    scaleY: obj.scaleY || 1,
                    opacity: obj.opacity ?? 1,
                    originX: obj.originX || "left",
                    originY: obj.originY || "top",
                    subType: obj.subType || null,
                });

                canvas.add(line);
                switch (obj.subType) {
                    case "dashed":
                        line.set({ strokeDashArray: [10, 5] });
                        break;

                    case "dotted":
                        line.set({ strokeDashArray: [2, 6] });
                        break;

                    case "arrow-right": {
                        const arrow = new Triangle({
                            left: obj.x2,
                            top: obj.y2,
                            originX: "center",
                            originY: "center",
                            angle: line.angle,
                            width: 15,
                            height: 15,
                            fill: obj.stroke || "black",
                        });
                        canvas.add(arrow);
                        break;
                    }

                    case "arrow-thin-right": {
                        const arrow = new Triangle({
                            left: obj.x2,
                            top: obj.y2,
                            originX: "center",
                            originY: "center",
                            angle: line.angle,
                            width: 8,
                            height: 15,
                            fill: obj.stroke || "black",
                        });
                        canvas.add(arrow);
                        break;
                    }

                    case "dotted-arrow-right": {
                        line.set({ strokeDashArray: [2, 6] });
                        const arrow = new Triangle({
                            left: obj.x2,
                            top: obj.y2,
                            originX: "center",
                            originY: "center",
                            angle: line.angle,
                            width: 15,
                            height: 15,
                            fill: obj.stroke || "black",
                        });
                        canvas.add(arrow);
                        break;
                    }

                    case "solid-2":
                        line.set({ strokeWidth: (obj.strokeWidth || 2) * 2 });
                        break;

                    case "arrow-both": {
                        const arrow1 = new Triangle({
                            left: obj.x1,
                            top: obj.y1,
                            originX: "center",
                            originY: "center",
                            angle: line.angle + 180,
                            width: 15,
                            height: 15,
                            fill: obj.stroke || "black",
                        });
                        const arrow2 = new Triangle({
                            left: obj.x2,
                            top: obj.y2,
                            originX: "center",
                            originY: "center",
                            angle: line.angle,
                            width: 15,
                            height: 15,
                            fill: obj.stroke || "black",
                        });
                        canvas.add(arrow1);
                        canvas.add(arrow2);
                        break;
                    }

                    case "dotted-arrow-both": {
                        line.set({ strokeDashArray: [2, 6] });
                        const arrow1 = new Triangle({
                            left: obj.x1,
                            top: obj.y1,
                            originX: "center",
                            originY: "center",
                            angle: line.angle + 180,
                            width: 15,
                            height: 15,
                            fill: obj.stroke || "black",
                        });
                        const arrow2 = new Triangle({
                            left: obj.x2,
                            top: obj.y2,
                            originX: "center",
                            originY: "center",
                            angle: line.angle,
                            width: 15,
                            height: 15,
                            fill: obj.stroke || "black",
                        });
                        canvas.add(arrow1);
                        canvas.add(arrow2);
                        break;
                    }

                    case "arrow-left-filled": {
                        const arrow = new Triangle({
                            left: obj.x1,
                            top: obj.y1,
                            originX: "center",
                            originY: "center",
                            angle: line.angle + 180,
                            width: 15,
                            height: 15,
                            fill: obj.stroke || "black",
                        });
                        canvas.add(arrow);
                        break;
                    }

                    case "circle-ends": {
                        const c1 = new Circle({
                            left: obj.x1,
                            top: obj.y1,
                            radius: 5,
                            fill: obj.stroke || "black",
                            originX: "center",
                            originY: "center",
                        });
                        const c2 = new Circle({
                            left: obj.x2,
                            top: obj.y2,
                            radius: 5,
                            fill: obj.stroke || "black",
                            originX: "center",
                            originY: "center",
                        });
                        canvas.add(c1);
                        canvas.add(c2);
                        break;
                    }

                    case "diamond-ends": {
                        const d1 = new Polygon(
                            [
                                { x: 0, y: -6 },
                                { x: 6, y: 0 },
                                { x: 0, y: 6 },
                                { x: -6, y: 0 },
                            ],
                            {
                                left: obj.x1,
                                top: obj.y1,
                                fill: obj.stroke || "black",
                                originX: "center",
                                originY: "center",
                            }
                        );
                        //const d2 = d1.clone();
                        //d2.set({ left: obj.x2, top: obj.y2 });
                        canvas.add(d1);
                        //canvas.add(d2);
                        break;
                    }

                    case "square-ends": {
                        const s1 = new Rect({
                            left: obj.x1,
                            top: obj.y1,
                            width: 10,
                            height: 10,
                            fill: obj.stroke || "black",
                            originX: "center",
                            originY: "center",
                        });
                        const s2 = s1.clone();
                        s2.set({ left: obj.x2, top: obj.y2 });
                        canvas.add(s1);
                        canvas.add(s2);
                        break;
                    }

                    case "hollow-square-ends": {
                        const s1 = new Rect({
                            left: obj.x1,
                            top: obj.y1,
                            width: 10,
                            height: 10,
                            stroke: obj.stroke || "black",
                            strokeWidth: 2,
                            fill: "transparent",
                            originX: "center",
                            originY: "center",
                        });
                        const s2 = s1.clone();
                        s2.set({ left: obj.x2, top: obj.y2 });
                        canvas.add(s1);
                        canvas.add(s2);
                        break;
                    }

                    case "hollow-diamond-ends": {
                        const d1 = new Polygon(
                            [
                                { x: 0, y: -6 },
                                { x: 6, y: 0 },
                                { x: 0, y: 6 },
                                { x: -6, y: 0 },
                            ],
                            {
                                left: obj.x1,
                                top: obj.y1,
                                stroke: obj.stroke || "black",
                                strokeWidth: 2,
                                fill: "transparent",
                                originX: "center",
                                originY: "center",
                            }
                        );
                        //const d2 = d1.clone();
                        //d2.set({ left: obj.x2, top: obj.y2 });
                        canvas.add(d1);
                        //canvas.add(d2);
                        break;
                    }
                }
            }

            // if (obj.type === "Line") {
            //     const line = new Line([obj.x1, obj.y1, obj.x2, obj.y2], {
            //         left: obj.left,
            //         top: obj.top,
            //         stroke: obj.stroke || "black",
            //         strokeWidth: obj.strokeWidth || 2,
            //         strokeDashArray: obj.strokeDashArray || null,
            //         angle: obj.angle || 0,
            //         scaleX: obj.scaleX || 1,
            //         scaleY: obj.scaleY || 1,
            //         opacity: obj.opacity ?? 1,
            //         originX: obj.originX || "left",
            //         originY: obj.originY || "top",
            //     });

            //     let groupObjects = [line];

            //     switch (obj.subType) {
            //         case "dashed":
            //             line.set({ strokeDashArray: [10, 5] });
            //             break;

            //         case "dotted":
            //             line.set({ strokeDashArray: [2, 6] });
            //             break;

            //         case "arrow-right": {
            //             const arrow = new Triangle({
            //                 left: obj.x2,
            //                 top: obj.y2,
            //                 originX: "center",
            //                 originY: "center",
            //                 angle: line.angle,
            //                 width: 15,
            //                 height: 15,
            //                 fill: obj.stroke || "black",
            //             });
            //             groupObjects.push(arrow);
            //             break;
            //         }

            //         case "arrow-thin-right": {
            //             const arrow = new Triangle({
            //                 left: obj.x2,
            //                 top: obj.y2,
            //                 originX: "center",
            //                 originY: "center",
            //                 angle: line.angle,
            //                 width: 8,
            //                 height: 15,
            //                 fill: obj.stroke || "black",
            //             });
            //             groupObjects.push(arrow);
            //             break;
            //         }

            //         case "dotted-arrow-right": {
            //             line.set({ strokeDashArray: [2, 6] });
            //             const arrow = new Triangle({
            //                 left: obj.x2,
            //                 top: obj.y2,
            //                 originX: "center",
            //                 originY: "center",
            //                 angle: line.angle,
            //                 width: 15,
            //                 height: 15,
            //                 fill: obj.stroke || "black",
            //             });
            //             groupObjects.push(arrow);
            //             break;
            //         }

            //         case "solid-2":
            //             line.set({ strokeWidth: (obj.strokeWidth || 2) * 2 });
            //             break;

            //         case "arrow-both": {
            //             const arrow1 = new Triangle({
            //                 left: obj.x1,
            //                 top: obj.y1,
            //                 originX: "center",
            //                 originY: "center",
            //                 angle: line.angle + 180,
            //                 width: 15,
            //                 height: 15,
            //                 fill: obj.stroke || "black",
            //             });
            //             const arrow2 = new Triangle({
            //                 left: obj.x2,
            //                 top: obj.y2,
            //                 originX: "center",
            //                 originY: "center",
            //                 angle: line.angle,
            //                 width: 15,
            //                 height: 15,
            //                 fill: obj.stroke || "black",
            //             });
            //             groupObjects.push(arrow1, arrow2);
            //             break;
            //         }

            //         case "dotted-arrow-both": {
            //             line.set({ strokeDashArray: [2, 6] });
            //             const arrow1 = new Triangle({
            //                 left: obj.x1,
            //                 top: obj.y1,
            //                 originX: "center",
            //                 originY: "center",
            //                 angle: line.angle + 180,
            //                 width: 15,
            //                 height: 15,
            //                 fill: obj.stroke || "black",
            //             });
            //             const arrow2 = new Triangle({
            //                 left: obj.x2,
            //                 top: obj.y2,
            //                 originX: "center",
            //                 originY: "center",
            //                 angle: line.angle,
            //                 width: 15,
            //                 height: 15,
            //                 fill: obj.stroke || "black",
            //             });
            //             groupObjects.push(arrow1, arrow2);
            //             break;
            //         }

            //         case "arrow-left-filled": {
            //             const arrow = new Triangle({
            //                 left: obj.x1,
            //                 top: obj.y1,
            //                 originX: "center",
            //                 originY: "center",
            //                 angle: line.angle + 180,
            //                 width: 15,
            //                 height: 15,
            //                 fill: obj.stroke || "black",
            //             });
            //             groupObjects.push(arrow);
            //             break;
            //         }

            //         case "circle-ends": {
            //             const c1 = new Circle({
            //                 left: obj.x1,
            //                 top: obj.y1,
            //                 radius: 5,
            //                 fill: obj.stroke || "black",
            //                 originX: "center",
            //                 originY: "center",
            //             });
            //             const c2 = new Circle({
            //                 left: obj.x2,
            //                 top: obj.y2,
            //                 radius: 5,
            //                 fill: obj.stroke || "black",
            //                 originX: "center",
            //                 originY: "center",
            //             });
            //             groupObjects.push(c1, c2);
            //             break;
            //         }

            //         case "diamond-ends": {
            //             const d1 = new Polygon(
            //                 [
            //                     { x: 0, y: -6 },
            //                     { x: 6, y: 0 },
            //                     { x: 0, y: 6 },
            //                     { x: -6, y: 0 },
            //                 ],
            //                 {
            //                     left: obj.x1,
            //                     top: obj.y1,
            //                     fill: obj.stroke || "black",
            //                     originX: "center",
            //                     originY: "center",
            //                 }
            //             );
            //             const d2 = d1.clone();
            //             d2.set({ left: obj.x2, top: obj.y2 });
            //             groupObjects.push(d1, d2);
            //             break;
            //         }

            //         case "square-ends": {
            //             const s1 = new Rect({
            //                 left: obj.x1,
            //                 top: obj.y1,
            //                 width: 10,
            //                 height: 10,
            //                 fill: obj.stroke || "black",
            //                 originX: "center",
            //                 originY: "center",
            //             });
            //             const s2 = s1.clone();
            //             s2.set({ left: obj.x2, top: obj.y2 });
            //             groupObjects.push(s1, s2);
            //             break;
            //         }

            //         case "hollow-square-ends": {
            //             const s1 = new Rect({
            //                 left: obj.x1,
            //                 top: obj.y1,
            //                 width: 10,
            //                 height: 10,
            //                 stroke: obj.stroke || "black",
            //                 strokeWidth: 2,
            //                 fill: "transparent",
            //                 originX: "center",
            //                 originY: "center",
            //             });
            //             const s2 = s1.clone();
            //             s2.set({ left: obj.x2, top: obj.y2 });
            //             groupObjects.push(s1, s2);
            //             break;
            //         }

            //         case "hollow-diamond-ends": {
            //             const d1 = new Polygon(
            //                 [
            //                     { x: 0, y: -6 },
            //                     { x: 6, y: 0 },
            //                     { x: 0, y: 6 },
            //                     { x: -6, y: 0 },
            //                 ],
            //                 {
            //                     left: obj.x1,
            //                     top: obj.y1,
            //                     stroke: obj.stroke || "black",
            //                     strokeWidth: 2,
            //                     fill: "transparent",
            //                     originX: "center",
            //                     originY: "center",
            //                 }
            //             );
            //             const d2 = d1.clone();
            //             d2.set({ left: obj.x2, top: obj.y2 });
            //             groupObjects.push(d1, d2);
            //             break;
            //         }
            //     }

            //     const group = new Group(groupObjects, {
            //         left: obj.left,
            //         top: obj.top,
            //         angle: obj.angle || 0,
            //         originX: obj.originX || "center",
            //         originY: obj.originY || "center",
            //     });

            //     canvas.add(group);
            // }

        };

        async function renderCanvas() {
            if (cardData && canvasRef.current) {
                const canvas = canvasRef.current.getCanvas?.();
                canvas.clear();

                if (cardData.backGroundImage) {
                    const bg = await FabricImage.fromURL(cardData.backGroundImage, { crossOrigin: "anonymous" });
                    bg.set({
                        left: 0,
                        top: 0,
                        selectable: false,
                        event: false,
                        scaleX: canvas.width / bg.width,
                        scaleY: canvas.height / bg.height,
                    });
                    canvas.backgroundImage = bg;
                }

                if (cardData.content?.length) {
                    for (const obj of cardData.content) {
                        await loadObject(obj, canvas);
                    }
                }

                canvas.renderAll();
            }
        }

        renderCanvas();
    }, [cardData, canvasRef]);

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

    // const { setSaveCanvasTrigger } = useContext(GlobalContext);
    // const handleSaveChanges1 = () => {
    //     if (typeof setSaveCanvasTrigger === "function") {
    //         setSaveCanvasTrigger((prev) => !prev);
    //     } else {
    //         console.error("setSaveCanvasTrigger is not a function");
    //     }
    //     //setSaveCanvasTrigger(true);
    // };

    function getFileKey(url) {
        const decoded = decodeURIComponent(url);
        const match = decoded.match(/\.amazonaws\.com\/([^?]+)/);
        const fileKey = match ? match[1] : null;
        return fileKey;
    }

    function isS3Url(url) {
        try {
            const parsedUrl = new URL(url);
            return parsedUrl.hostname.includes("amazonaws.com");
        } catch (error) {
            return false;
        }
    }

    const transformCanvasObjects = (objects = []) => {
        if (!Array.isArray(objects)) return [];

        return objects.map(obj => {
            if (!obj) return null;

            // 1. Try Fabric object
            if (obj.toObject && typeof obj.toObject === 'function') {
                try {
                    const plainObj = obj.toObject(['shadow', 'filters']);

                    if (obj.filters && obj.filters.length) {
                        plainObj.filters = obj.filters.map(f => {
                            if (f && f.toObject && typeof f.toObject === 'function') {
                                return f.toObject();
                            }
                            return f;
                        });
                    }

                    // if (["Rect", "Circle", "Triangle", "Path", "Polygon", "Ellipse", "Line"].includes(plainObj.type)) {
                    //     plainObj.subType = plainObj.type;
                    //     plainObj.type = "Shape";
                    // } else if (plainObj.type === "Line") {
                    //     plainObj.type = "Line";
                    //     plainObj.subType = obj.subType || "solid";
                    // }
                    if (plainObj.type === "Line") {
                        plainObj.type = "Line";
                        plainObj.subType = obj.subType || "solid";
                    }
                    else if (["Rect", "Circle", "Triangle", "Path", "Polygon", "Ellipse"].includes(plainObj.type)) {
                        plainObj.subType = plainObj.type;
                        plainObj.type = "Shape";
                    }

                    if (plainObj.type === 'Image' && obj.getSrc) {
                        const fileKey = getFileKey(obj.getSrc());
                        delete plainObj.src;
                        //plainObj.url = fileKey;
                        plainObj.url = fileKey || obj.getSrc() || "";
                        plainObj.crossOrigin = "anonymous";
                    }

                    return plainObj;
                } catch (err) {
                    console.log("Failed to convert Fabric object, fallback to manual:", err);
                }
            }

            // 2. Plain JS image
            else if (obj.type === 'Image' && obj.src) {
                return {
                    type: 'Image',
                    ...(obj.src && { url: isS3Url(obj.src) && getFileKey(obj.src) || obj.src }),
                    crossOrigin: "anonymous",
                    left: obj.left || 0,
                    top: obj.top || 0,
                    scaleX: obj.scaleX || 1,
                    scaleY: obj.scaleY || 1,
                    angle: obj.angle || 0,
                    skewX: obj.skewX || 0,
                    skewY: obj.skewY || 0,
                    originX: obj.originX || 'left',
                    originY: obj.originY || 'top',
                    width: obj.width || 0,
                    height: obj.height || 0,
                    opacity: obj.opacity || 1,
                    visible: obj.visible !== false,
                    filters: obj.filters || [],
                    shadow: obj.shadow || null,
                };
            }

            // 3. Text
            else if (obj.type === 'IText' || obj.type === 'Text') {
                return {
                    type: obj.type,
                    text: obj.text,
                    fontSize: obj.fontSize,
                    fontFamily: obj.fontFamily,
                    fontStyle: obj.fontStyle,
                    fontWeight: obj.fontWeight,
                    lineHeight: obj.lineHeight,
                    charSpacing: obj.charSpacing,
                    textAlign: obj.textAlign,
                    underline: obj.underline,
                    linethrough: obj.linethrough,
                    overline: obj.overline,
                    direction: obj.direction,
                    textBackgroundColor: obj.textBackgroundColor,
                    left: obj.left,
                    top: obj.top,
                    scaleX: obj.scaleX,
                    scaleY: obj.scaleY,
                    angle: obj.angle,
                    skewX: obj.skewX,
                    skewY: obj.skewY,
                    originX: obj.originX,
                    originY: obj.originY,
                    fill: obj.fill,
                    stroke: obj.stroke,
                    strokeWidth: obj.strokeWidth,
                    shadow: obj.shadow,
                    opacity: obj.opacity,
                    visible: obj.visible,
                    styles: obj.styles,
                };
            }
            console.warn("Skipping unknown object:", obj);
            return null;
        }).filter(Boolean);
    };

    const handleSaveChanges = async () => {
        const canvas = canvasRef.current.getCanvas?.();
        if (!canvas || !cardData) return;

        try {
            const canvasObjects = canvas.getObjects();
            console.log("Canvas Objects:", canvasObjects);

            const content = JSON.stringify(transformCanvasObjects(Array.isArray(canvasObjects) ? canvasObjects : []));
            console.log("content", content);

            const payload = {
                name: cardData.name,
                mainCategory: cardData.mainCategory?._id || cardData.mainCategory,
                ...(cardData.subCategory && { subCategory: cardData.subCategory }),
                userId: cardData.userId,
                orientation: cardData.orientation,
                price: cardData.price,
                isCustom: cardData.isCustom,
                isPremium: cardData.isPremium,
                tags: cardData.tags,

                content,
                image: getFileKey(cardData.image),
                backGroundImage: getFileKey(cardData.backGroundImage),
                color: canvas.backgroundColor || cardData.color || null,
                isPhotoSupport: canvas.isPhotoSupport ?? cardData.isPhotoSupport ?? false,
            };

            console.log("payload", payload);

            await networkRequest("PATCH", API_ENDPOINTS.UPDATE_CARD, payload, {}, {}, { cardId: id });
            alert("Changes saved successfully!");
        } catch (error) {
            console.error("Failed to save changes:", error);
        }
    };

    const handleDeleteSelectedCanvas = () => {
        const canvas = canvasRef.current.getCanvas?.();
        if (!canvas) return;

        const active = canvas.getActiveObject();
        if (active) {
            canvas.remove(active);
            canvas.discardActiveObject();
            canvas.requestRenderAll();
        }
    };

    const [openDownload, setOpenDownload] = useState(false);

    const handleDownload = () => {
        if (!canvasRef.current) return;
        const canvas = canvasRef.current.getCanvas?.();
        if (canvas) {
            const dataURL = canvas.toDataURL({
                format: "png",
                quality: 1,
            });

            const link = document.createElement("a");
            link.href = dataURL;
            link.download = "card.png";
            link.click();
        }
    };

    const [isPreviewOpen, setIsPreviewOpen] = useState(false);
    const [previewUrl, setPreviewUrl] = useState(null);
    const handlePreview = () => {
        if (!canvasRef.current) return;
        const canvas = canvasRef.current.getCanvas?.();

        if (canvas) {
            const dataURL = canvas.toDataURL({
                format: "png",
                quality: 1,
            });
            setPreviewUrl(dataURL);
            setIsPreviewOpen(true);
        }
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
                        <div className="topbar-item">
                            <img
                                src={Delete}
                                alt="Delete"
                                onClick={handleDeleteSelectedCanvas}
                            />
                        </div>
                    </div>
                    <div className="topbar-right">
                        <button className="icon-btn fileupload" onClick={handleSaveChanges}><img src={filedownload} alt="filedownload" />Save</button>
                        <button
                            className="preview-btn"
                            onClick={handlePreview}
                        >
                            <img src={privieweye} alt="preview" />Preview</button>
                        <button
                            className="download-btn"
                            //onClick={handleDownload}
                            onClick={() => setOpenDownload(true)}
                        >
                            Download
                        </button>
                    </div>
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

                {isPreviewOpen && (
                    <div className="preview-overlay">
                        <div className="preview-header">
                            <button className="back-btn" onClick={() => setIsPreviewOpen(false)}>← Back to Editing</button>
                        </div>
                        <div className="preview-content">
                            <img src={previewUrl} alt="Card Preview" className="preview-image" />
                        </div>
                    </div>
                )}

                <DownloadPopup
                    open={openDownload}
                    onClose={() => setOpenDownload(false)}
                    canvasRef={canvasRef}
                />
            </main>
        </>
    );
};

export default TopbarActions;