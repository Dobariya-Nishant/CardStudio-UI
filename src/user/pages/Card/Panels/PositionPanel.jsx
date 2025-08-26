import React, { useState, useEffect, useContext, useRef } from 'react';
import bringToFrontIcon1 from "../../../../assets/GreetingCard/bringToFrontIcon.png"
import bringForwardIcon1 from "../../../../assets/GreetingCard/bringForwardIcon.png"
import sendBackwardIcon1 from "../../../../assets/GreetingCard/sendBackwardIcon.png"
import sendToBackIcon1 from "../../../../assets/GreetingCard/sendToBackIcon.png"
import topIcon1 from "../../../../assets/GreetingCard/topIcon.png"
import leftIcon1 from "../../../../assets/GreetingCard/leftIcon.png"
import middleIcon1 from "../../../../assets/GreetingCard/middleIcon.png"
import centerIcon1 from "../../../../assets/GreetingCard/centerIcon.png"
import bottomIcon1 from "../../../../assets/GreetingCard/bottomIcon.png"
import rightIcon1 from "../../../../assets/GreetingCard/rightIcon.png"

const PositionPanel = ({
    width, height, setWidth, setHeight,
    applySize, alignObject,
    bringToFront, bringForward, sendBackward, sendToBack,
}) => (
    <div className="position-popup">
        <h4 className="heading">Position</h4>
        <div className="section">
            <h5>Layers position</h5>
            <div className="icon-group">
                <span onClick={bringToFront}><img src={bringToFrontIcon1} alt="Bring to Front" /> Bring to Front</span>
                <span onClick={bringForward}><img src={bringForwardIcon1} alt="Bring Forward" /> Bring Forward</span>
                <span onClick={sendBackward}><img src={sendBackwardIcon1} alt="Send Backward" /> Send Backward</span>
                <span onClick={sendToBack}><img src={sendToBackIcon1} alt="Send to Back" /> Send to Back</span>
            </div>
        </div>
        <div className="section">
            <h5>Align to Page</h5>
            <div className="icon-group align-icons">
                <span onClick={() => alignObject("top")}><img src={topIcon1} alt="Top" />Top</span>
                <span onClick={() => alignObject("left")}><img src={leftIcon1} alt="Left" />Left</span>
                <span onClick={() => alignObject("middle")}><img src={middleIcon1} alt="Middle" />Middle</span>
                <span onClick={() => alignObject("center")}><img src={centerIcon1} alt="Center" />Center</span>
                <span onClick={() => alignObject("bottom")}><img src={bottomIcon1} alt="Bottom" />Bottom</span>
                <span onClick={() => alignObject("right")}><img src={rightIcon1} alt="Right" />Right</span>
            </div>
        </div>
        <div className="input-group">
            <div>
                <label>Width</label>
                <input type="number" value={width} onChange={(e) => setWidth(e.target.value)} style={{ width: "50%" }} />
                <label>Height</label>
                <input type="number" value={height} onChange={(e) => setHeight(e.target.value)} style={{ width: "50%" }} />
                <div>
                    <button style={{ width: "100px", height: "40px", marginTop: "10px", border: "none" }} onClick={applySize}>Apply</button>
                </div>
            </div>
        </div>
    </div>
);

export default PositionPanel;
