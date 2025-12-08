
import React, { useState } from "react";
import "./VideoGenerate.css";
import { IoMdSwap } from "react-icons/io";
import uploadimage from "../../../../assets/GreetingCard/uploadimage.png"


const VideoGenerate = () => {
    const [selectedModel, setSelectedModel] = useState();

    return (
        <>
            <div className="video-generate-container">
                <h3 className="title">Video Generation</h3>

                <select
                    className="model-select"
                    value={selectedModel}
                    onChange={(e) => setSelectedModel(e.target.value)}
                >
                    <option>Choose video model</option>
                    <option>Studio 2.1</option>
                    <option>Studio 2.1 master</option>
                    <option>Studio 2.0 master</option>
                    <option>Studio 1.6</option>
                    <option>Studio 1.5</option>
                    <option>Studio 1.0</option>
                </select>

                <label className="section-label">Image Upload Here</label>
                <div className="upload-section">
                    <div className="upload-box">
                        <div className="upload-icon"><img src={uploadimage} alt="uploadimage" /></div>
                        <p>Drag an image or upload</p>
                        <span className="upload-subtext">Start Image</span>
                    </div>

                    <div className="swap-icon">
                        <IoMdSwap size={24} />
                    </div>

                    <div className="upload-box">
                        <div className="upload-icon"><img src={uploadimage} alt="uploadimage" /></div>
                        <p>Drag an image or upload</p>
                        <span className="upload-subtext">End Image</span>
                    </div>
                </div>

                <label className="section-label">Prompt</label>
                <textarea
                    className="text-area"
                    placeholder="Please describe your creative ideas for the video....."
                />

                <div className="motion-section">
                    <label className="section-label">Motion Effect</label>
                    <span className="arrows">➤</span>
                </div>

                <label className="section-label">Negative Prompt (optional)</label>
                <textarea
                    className="text-area"
                    placeholder="List the types of content you don’t want to see in the video."
                />

                <div className="settings-row">
                    <div className="setting-box">
                        <span className="icon">⏱</span>
                        <select>
                            <option>5 second</option>
                            <option>8 second</option>
                            <option>10 second</option>
                        </select>
                    </div>

                    <div className="setting-box">
                        <span className="icon">🖼️</span>
                        <select>
                            <option>1:1 Square</option>
                            <option>21:9 Ultrawide</option>
                            <option>16:9 Widescreen</option>
                            <option>4:3 Classic</option>
                            <option>4:4 Traditinoal</option>
                            <option>9:16 Social Story</option>
                        </select>
                    </div>
                </div>

                <button className="generate-btn">Generate Video</button>
            </div>
        </>
    )
}

export default VideoGenerate;
