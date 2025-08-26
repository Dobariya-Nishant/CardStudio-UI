import React, { useState, useEffect } from 'react';
import { Rect, Circle, Triangle, Line, Ellipse, Polygon, Path, FabricImage } from 'fabric';
import adImage from "../../../../assets/GreetingCard/ad-image.png"


const LINE_TYPES = [
    { type: 'solid' },
    { type: 'dashed' },
    { type: 'dotted' },
    { type: 'arrow-right' },
    { type: 'arrow-thin-right' },
    { type: 'dotted-arrow-right' },
    { type: 'solid-2' },
    { type: 'arrow-both' },
    { type: 'dotted-arrow-both' },
    { type: 'arrow-left-filled' },
    { type: 'circle-ends' },
    { type: 'diamond-ends' },
    { type: 'square-ends' },
    { type: 'hollow-square-ends' },
    { type: 'hollow-diamond-ends' },
];

const shapesList = [
    {
        name: "Square",
        type: "rect",
        render: () => <div style={{ width: 24, height: 24, background: "#000" }} />
    },
    {
        name: "Rounded Rectangle",
        type: "rounded-rect",
        render: () => <div style={{ width: 24, height: 20, borderRadius: 6, background: "#000" }} />
    },
    {
        name: "Circle",
        type: "circle",
        render: () => <div style={{ width: 24, height: 24, borderRadius: "50%", background: "#000" }} />
    },
    {
        name: "Triangle",
        type: "triangle",
        render: () => (
            <div style={{
                width: 0, height: 0,
                borderLeft: "12px solid transparent",
                borderRight: "12px solid transparent",
                borderBottom: "24px solid black"
            }} />
        )
    },
    {
        name: "Inverted Triangle",
        type: "inv-triangle",
        render: () => (
            <div style={{
                width: 0, height: 0,
                borderLeft: "12px solid transparent",
                borderRight: "12px solid transparent",
                borderTop: "24px solid black"
            }} />
        )
    },
    {
        name: "Diamond",
        type: "diamond",
        render: () => (
            <div style={{
                width: 20,
                height: 20,
                background: "#000",
                transform: "rotate(45deg)"
            }} />
        )
    },
    {
        name: "Pentagon",
        type: "pentagon",
        render: () => (
            <svg width="24" height="24" viewBox="0 0 100 100">
                <polygon points="50,0 100,38 81,100 19,100 0,38" fill="black" />
            </svg>
        )
    },
    {
        name: "Hexagon",
        type: "hexagon",
        render: () => (
            <svg width="24" height="24" viewBox="0 0 100 100">
                <polygon points="50,0 93,25 93,75 50,100 7,75 7,25" fill="black" />
            </svg>
        )
    },
    {
        name: "Heptagon",
        type: "heptagon",
        render: () => (
            <svg width="24" height="24" viewBox="0 0 100 100">
                <polygon points="50,0 90,30 80,80 50,100 20,80 10,30" fill="black" />
            </svg>
        )
    },
    {
        name: "Octagon",
        type: "octagon",
        render: () => (
            <svg width="24" height="24" viewBox="0 0 100 100">
                <polygon points="30,0 70,0 100,30 100,70 70,100 30,100 0,70 0,30" fill="black" />
            </svg>
        )
    },
    {
        name: "Star 4 Point",
        type: "star4",
        render: () => <div style={{ fontSize: 18 }}>✦</div>
    },
    {
        name: "Star 5 Point",
        type: "star5",
        render: () => <div style={{ fontSize: 18 }}>★</div>
    },
    {
        name: "Star 6 Point",
        type: "star6",
        render: () => <div style={{ fontSize: 18 }}>✶</div>
    },
    {
        name: "Starburst",
        type: "starburst",
        render: () => (
            <svg width="24" height="24" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="45" fill="black" />
            </svg>
        )
    },
    {
        name: "Scallop",
        type: "scallop",
        render: () => (
            <svg width="24" height="24" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="40" stroke="black" strokeDasharray="5,5" fill="black" />
            </svg>
        )
    },
    {
        name: "Arrow Right",
        type: "arrow-right",
        render: () => <div style={{ fontSize: 20 }}>➡</div>
    },
    {
        name: "Arrow Left",
        type: "arrow-left",
        render: () => <div style={{ fontSize: 20 }}>⬅</div>
    },
    {
        name: "Arrow Up",
        type: "arrow-up",
        render: () => <div style={{ fontSize: 20 }}>⬆</div>
    },
    {
        name: "Arrow Down",
        type: "arrow-down",
        render: () => <div style={{ fontSize: 20 }}>⬇</div>
    },
    {
        name: "Capsule",
        type: "capsule",
        render: () => <div style={{ width: 28, height: 14, borderRadius: "999px", background: "#000" }} />
    },
    {
        name: "Chevron",
        type: "chevron",
        render: () => (
            <svg width="24" height="24" viewBox="0 0 100 100">
                <polygon points="0,50 50,0 100,50 50,100" fill="black" />
            </svg>
        )
    },
    {
        name: "Cross",
        type: "cross",
        render: () => <div style={{ fontSize: 18 }}>✚</div>
    },
    {
        name: "Plus",
        type: "plus",
        render: () => <div style={{ fontSize: 18 }}>➕</div>
    },
    {
        name: "Heart",
        type: "heart",
        render: () => <div style={{ fontSize: 18 }}>❤️</div>
    },
    {
        name: "Trapezoid",
        type: "trapezoid",
        render: () => (
            <svg width="30" height="20">
                <polygon points="5,20 25,20 20,0 10,0" fill="black" />
            </svg>
        )
    },
    {
        name: "Half Circle",
        type: "half-circle",
        render: () => (
            <svg width="24" height="24" viewBox="0 0 100 100">
                <path d="M100,100 A50,50 0 0,0 0,100 Z" fill="black" />
            </svg>
        )
    },
    {
        name: "Rounded Bottom",
        type: "bottom-round",
        render: () => (
            <svg width="24" height="24" viewBox="0 0 100 100">
                <path d="M0,0 H100 V70 Q50,100 0,70 Z" fill="black" />
            </svg>
        )
    }
];
const STICKER_CATEGORIES = ['Birthday', 'Animals', 'Emoji', 'Babies', 'Flowers'];
const GIPHY_API_KEY = 'TIg4ZmSJQTkJwFFtUEDTaCvEqtoLoTlV';

const ElementsPanel = ({ canvasRef }) => {
    const [showAllShapes, setShowAllShapes] = useState(false);
    const displayedShapes = showAllShapes ? shapesList : shapesList.slice(0, 10);

    const toggleShapes = () => setShowAllShapes(!showAllShapes);

    const addShapeToCanvas = (type) => {
        const canvas = canvasRef.current?.getCanvas?.();
        if (!canvas) return;
        let shape = null;
        switch (type) {
            case "rect":
                shape = new Rect({ width: 100, height: 100, fill: "#000", left: 100, top: 100 });
                break;
            case "rect-wide":
                shape = new Rect({ width: 150, height: 60, fill: "#000", left: 100, top: 100 });
                break;
            case "circle":
                shape = new Circle({ radius: 50, fill: "#000", left: 100, top: 100 });
                break;
            case "triangle":
                shape = new Triangle({ width: 100, height: 100, fill: "#000", left: 100, top: 100 });
                break;
            case "line":
                shape = new Line([100, 100, 200, 100], { stroke: "#000", strokeWidth: 4 });
                break;
            case "ellipse":
                shape = new Ellipse({ rx: 60, ry: 40, fill: "#000", left: 100, top: 100 });
                break;
            case "arrow-right":
                shape = new Path("M0 50 L80 50 L60 30 M80 50 L60 70", {
                    fill: "",
                    stroke: "#000",
                    strokeWidth: 5,
                    left: 100,
                    top: 100
                });
                break;
            case "star":
                shape = new Path("M 50 15 L 61 35 L 85 35 L 66 50 L 72 72 L 50 60 L 28 72 L 34 50 L 15 35 L 39 35 Z", {
                    fill: "#000",
                    left: 100,
                    top: 100,
                    scaleX: 0.8,
                    scaleY: 0.8
                });
                break;
            case "heart":
                shape = new Path("M272.701,0c-76.822,0-139.281,62.459-139.281,139.281c0,76.822,139.281,178.719,139.281,178.719s139.281-101.897,139.281-178.719 C411.982,62.459,349.523,0,272.701,0z", {
                    fill: "#000",
                    scaleX: 0.1,
                    scaleY: 0.1,
                    left: 100,
                    top: 100
                });
                break;
            case "pentagon":
                shape = new Polygon([
                    { x: 50, y: 0 },
                    { x: 100, y: 38 },
                    { x: 81, y: 100 },
                    { x: 19, y: 100 },
                    { x: 0, y: 38 },
                ], { fill: "#000", left: 100, top: 100 });
                break;
            case "hexagon":
                shape = new Polygon([
                    { x: 50, y: 0 },
                    { x: 93, y: 25 },
                    { x: 93, y: 75 },
                    { x: 50, y: 100 },
                    { x: 7, y: 75 },
                    { x: 7, y: 25 },
                ], { fill: "#000", left: 100, top: 100 });
                break;

            case "trapezoid":
                shape = new Polygon([
                    { x: 30, y: 0 },
                    { x: 70, y: 0 },
                    { x: 100, y: 100 },
                    { x: 0, y: 100 },
                ], { fill: "#000", left: 100, top: 100 });
                break;

            case "rounded-rect":
                shape = new Rect({
                    width: 100,
                    height: 60,
                    rx: 15,
                    ry: 15,
                    fill: "#000",
                    left: 100,
                    top: 100
                });
                break;

            default:
                console.log("Shape not implemented yet");
                return;
        }
        if (shape) {
            canvas.add(shape);
            canvas.setActiveObject(shape);
            canvas.renderAll();
        }
    };

    const [category, setCategory] = useState('Birthday');
    const [stickers, setStickers] = useState([]);
    useEffect(() => {
        const fetchStickers = async () => {
            try {
                const res = await fetch(
                    `https://api.giphy.com/v1/stickers/search?api_key=${GIPHY_API_KEY}&q=${category}`
                );
                const data = await res.json();
                setStickers(data.data);
            } catch (err) {
                console.error('Error fetching stickers:', err);
            }
        };

        fetchStickers();
    }, [category]);

    const addStickerToCanvas = (url) => {
        const canvas = canvasRef.current?.getCanvas?.();
        if (!canvas) return;
        FabricImage.fromURL(url).then((img) => {
            img.set({
                left: 100,
                top: 100,
                scaleX: 0.5,
                scaleY: 0.5,
                selectable: true,
            });
            canvas.add(img);
            canvas.setActiveObject(img);
            canvas.renderAll();
        });
    };

    const addLineToCanvas = (type) => {
        const canvas = canvasRef.current?.getCanvas?.();
        if (!canvas) return;

        const line = new Line([50, 50, 200, 50], {
            stroke: 'black',
            strokeWidth: 2,
            selectable: true,
        });

        const triangle = new Triangle({
            width: 10,
            height: 12,
            fill: 'black',
            left: 200,
            top: 50,
            angle: 90,
            originX: 'center',
            originY: 'center',
        });

        switch (type) {
            case 'solid':
            case 'solid-2':
                break;

            case 'dashed':
                line.set({ strokeDashArray: [10, 5] });
                break;

            case 'dotted':
                line.set({ strokeDashArray: [2, 4] });
                break;

            case 'arrow-right':
                canvas.add(line, triangle);
                return;

            case 'arrow-thin-right':
                triangle.set({ width: 6, height: 8 });
                canvas.add(line, triangle);
                return;

            case 'dotted-arrow-right':
                line.set({ strokeDashArray: [2, 4] });
                canvas.add(line, triangle);
                return;

            case 'arrow-both':
                const leftTriangle = new Triangle({
                    width: 10,
                    height: 12,
                    fill: 'black',
                    left: 50,
                    top: 50,
                    angle: -90,
                    originX: 'center',
                    originY: 'center',
                });
                canvas.add(line, leftTriangle, triangle);
                return;

            case 'dotted-arrow-both':
                line.set({ strokeDashArray: [2, 4] });
                const leftTri = new Triangle({
                    width: 10,
                    height: 12,
                    fill: 'black',
                    left: 50,
                    top: 50,
                    angle: -90,
                    originX: 'center',
                    originY: 'center',
                });
                canvas.add(line, leftTri, triangle);
                return;

            case 'arrow-left-filled':
                const arrowLeft = new Triangle({
                    width: 10,
                    height: 12,
                    fill: 'black',
                    left: 50,
                    top: 50,
                    angle: -90,
                    originX: 'center',
                    originY: 'center',
                });
                canvas.add(line, arrowLeft);
                return;

            case 'circle-ends':
                const circle1 = new Circle({
                    radius: 4,
                    fill: 'black',
                    left: 50,
                    top: 50,
                    originX: 'center',
                    originY: 'center',
                });
                const circle2 = new Circle({
                    radius: 4,
                    fill: 'black',
                    left: 200,
                    top: 50,
                    originX: 'center',
                    originY: 'center',
                });
                canvas.add(line, circle1, circle2);
                return;

            case 'diamond-ends':
                const diamond1 = new Rect({
                    width: 10,
                    height: 10,
                    fill: 'black',
                    angle: 45,
                    left: 50,
                    top: 50,
                    originX: 'center',
                    originY: 'center',
                });
                const diamond2 = new Rect({
                    width: 10,
                    height: 10,
                    fill: 'black',
                    angle: 45,
                    left: 200,
                    top: 50,
                    originX: 'center',
                    originY: 'center',
                });
                canvas.add(line, diamond1, diamond2);
                return;

            case 'square-ends':
                const square1 = new Rect({
                    width: 8,
                    height: 8,
                    fill: 'black',
                    left: 50,
                    top: 50,
                    originX: 'center',
                    originY: 'center',
                });
                const square2 = new Rect({
                    width: 8,
                    height: 8,
                    fill: 'black',
                    left: 200,
                    top: 50,
                    originX: 'center',
                    originY: 'center',
                });
                canvas.add(line, square1, square2);
                return;

            case 'hollow-square-ends':
                const hollowSquare1 = new Rect({
                    width: 8,
                    height: 8,
                    stroke: 'black',
                    strokeWidth: 1,
                    fill: 'white',
                    left: 50,
                    top: 50,
                    originX: 'center',
                    originY: 'center',
                });
                const hollowSquare2 = new Rect({
                    width: 8,
                    height: 8,
                    stroke: 'black',
                    strokeWidth: 1,
                    fill: 'white',
                    left: 200,
                    top: 50,
                    originX: 'center',
                    originY: 'center',
                });
                canvas.add(line, hollowSquare1, hollowSquare2);
                return;

            case 'hollow-diamond-ends':
                const hollowDiamond1 = new Rect({
                    width: 10,
                    height: 10,
                    stroke: 'black',
                    strokeWidth: 1,
                    fill: 'white',
                    angle: 45,
                    left: 50,
                    top: 50,
                    originX: 'center',
                    originY: 'center',
                });
                const hollowDiamond2 = new Rect({
                    width: 10,
                    height: 10,
                    stroke: 'black',
                    strokeWidth: 1,
                    fill: 'white',
                    angle: 45,
                    left: 200,
                    top: 50,
                    originX: 'center',
                    originY: 'center',
                });
                canvas.add(line, hollowDiamond1, hollowDiamond2);
                return;

            default:
                break;
        }

        canvas.add(line);
        canvas.setActiveObject(line);
        canvas.renderAll();
    };


    return (
        <div className="elements-panel">
            <div className="ad-section">
                <h3>Google and Activatree ads</h3>
                <img src={adImage} alt="Ad" className="ad-image" />
            </div>
            <input className="elements-search" type="text" placeholder="Search Here..." />
            <div className="section">
                <div className="section-header">
                    <span>All Elements</span>
                </div>
                <div className="subsection">
                    <div className="sub-header">
                        <span>Lines</span>
                    </div>
                    <div className="lines-preview">
                        {LINE_TYPES.map((item, i) => (
                            <div
                                key={i}
                                className={`line-preview-item ${item.type}`}
                                title={item.type}
                                onClick={() => addLineToCanvas(item.type)}
                            ></div>
                        ))}
                    </div>
                </div>
                <div className="subsection">
                    <div className="sub-header">
                        <span>Shapes</span>
                        <a onClick={toggleShapes} style={{ cursor: "pointer" }}>
                            {showAllShapes ? "See Less" : "See All"}
                        </a>
                    </div>
                    <div className="shapes-preview">
                        {(showAllShapes ? shapesList : shapesList.slice(0, 10)).map((shape, index) => (
                            <div
                                key={index}
                                className="shape-box"
                                onClick={() => addShapeToCanvas(shape.type)}
                                title={shape.name}
                            >
                                {shape.render()}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="section">
                <div className="sub-header">
                    <span>Stickers</span>
                </div>
                <div className="sticker-categories">
                    {STICKER_CATEGORIES.map((cat, i) => (
                        <button key={i} onClick={() => setCategory(cat)} className="tag-btn">
                            {cat}
                        </button>
                    ))}
                </div>
                <div className="stickers-grid">
                    {stickers.map((sticker, i) => (
                        <img
                            key={i}
                            src={sticker.images.fixed_height.url}
                            alt={sticker.title}
                            style={{ width: 100, height: 100, cursor: 'pointer' }}
                            onClick={() => addStickerToCanvas(sticker.images.fixed_height.url)}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ElementsPanel;
