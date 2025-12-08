import React, { useState, useRef, useEffect } from 'react';
import { useParams } from "react-router-dom";
//import { useCard } from "../../../context/cardContext";
import LeftSidebar from './Sidebars/LeftSidebar';
import RightSidebar from './Sidebars/RightSidebar';
import PagePreview from './Sidebars/PagePreview';
import TopbarActions from './Topbar/TopbarActions';
import NavbarCard from '../../pages/NavbarCard';
import '../EditCardPage.css';
import API_ENDPOINTS from "../../../api/apiConfig";
import { networkRequest } from "../../../utils/networkRequest";
import SharePopup from "./SharePopup";

const EditCardPage = () => {
    const [activeSection, setActiveSection] = useState("template");
    const canvasRef = useRef(null);
    const [activeImage, setActiveImage] = useState(null);
    const [width, setWidth] = useState("");
    const [height, setHeight] = useState("");
    const { id } = useParams();
    //const { dispatch } = useCard();
    const [canvas, setCanvas] = useState(null);
    const [cardData, setCardData] = useState(null);

    useEffect(() => {
        const fetchCardData = async () => {
            try {
                const response = await networkRequest("GET", API_ENDPOINTS.GET_ONE_CARD, {}, {}, {}, { id });
                if (response?.data) {
                    setCardData(response.data);
                    // const card = response.data;
                    // dispatch({
                    //     type: "CHANGE_TEMPLATE",
                    //     payload: {
                    //         cardId: card._id,
                    //         backGround: card.image || card.backGroundImage,
                    //         elements: card.texts || card.content || [],
                    //     },
                    // });
                }
                // if (!response?.data) return;
            } catch (error) {
                console.error("Failed to fetch card data:", error);
            }
        };
        if (id) fetchCardData();
    }, [id]);

    useEffect(() => {
        const interval = setInterval(() => {
            const active = canvasRef.current?.getActiveObject?.();
            if (active?.type === "image") {
                setActiveImage(active);
            } else {
                setActiveImage(null);
            }
        }, 500);
        return () => clearInterval(interval);
    }, [canvasRef]);

    const bringToFront = () => canvasRef.current?.bringToFront?.();
    const bringForward = () => canvasRef.current?.bringForward?.();
    const sendBackward = () => canvasRef.current?.sendBackward?.();
    const sendToBack = () => canvasRef.current?.sendToBack?.();

    const alignObject = (type) => {
        const canvas = canvasRef.current?.getCanvas?.();
        const obj = canvas?.getActiveObject();
        if (!obj) return;

        const canvasWidth = canvas.width;
        const canvasHeight = canvas.height;

        switch (type) {
            case "left": obj.left = 0; break;
            case "center": obj.left = (canvasWidth - obj.getScaledWidth()) / 2; break;
            case "right": obj.left = canvasWidth - obj.getScaledWidth(); break;
            case "top": obj.top = 0; break;
            case "middle": obj.top = (canvasHeight - obj.getScaledHeight()) / 2; break;
            case "bottom": obj.top = canvasHeight - obj.getScaledHeight(); break;
        }

        obj.setCoords();
        canvas.renderAll();
    };

    const applySize = () => {
        const obj = canvasRef.current?.getActiveObject?.();
        if (!obj) return;
        obj.scaleToWidth(parseInt(width));
        obj.scaleToHeight(parseInt(height));
        obj.setCoords();
        canvasRef.current?.getCanvas?.().renderAll();
    };

    const [showShare, setShowShare] = useState(false);

    return (
        <>
            <NavbarCard
                activeSection={activeSection}
                setActiveSection={setActiveSection}
                onShareClick={() => setShowShare(true)}
            />

            <TopbarActions
                activeSection={activeSection}
                setActiveSection={setActiveSection}
                canvasRef={canvasRef}
                imageRef={activeImage}
                cardData={cardData}
            />
            <div className="edit-page">
                {/* <LeftSidebar activeSection={activeSection} setActiveSection={setActiveSection} /> */}
                <RightSidebar
                    activeSection={activeSection}
                    canvasRef={canvasRef}
                    bringToFront={bringToFront}
                    bringForward={bringForward}
                    sendBackward={sendBackward}
                    sendToBack={sendToBack}
                    alignObject={alignObject}
                    width={width}
                    height={height}
                    setWidth={setWidth}
                    setHeight={setHeight}
                    applySize={applySize}
                />
                <PagePreview />
            </div>

            {showShare && (
                <SharePopup
                    isOpen={showShare}
                    onClose={() => setShowShare(false)}
                    cardData={cardData}
                />
            )}
        </>
    );
};

export default EditCardPage;
