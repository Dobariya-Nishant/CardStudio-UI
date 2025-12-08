import React from 'react';
import "./VideoContent.css";
import sampleVideo from "../../../../assets/image-video.png"

const VideoContent = () => {

    return (
        <>

            <div className="canvas-container-wrapperss video-content-container">
                {/* Tabs Header */}
                <div className="video-tabs">
                    <button className="active-tab">🎬 Video</button>
                    <button>🖼️ Start Frame</button>
                    <button>🖼️ End Frame</button>
                    <button>⚙️ KLING 1.6</button>
                </div>

                {/* Description */}
                <p className="video-description">
                    On the other hand, we denounce with righteous indignation and dislike
                    men who are so beguiled and demoralized by the charms of pleasure of
                    the moment men who are so beguiled.
                </p>

                {/* Video / Image Preview */}
                <div className="video-preview-box">
                    <img src={sampleVideo} alt="Video Preview" className="video-preview" />
                </div>

                {/* Footer Controls */}
                <div className="video-footer">
                    <div className="video-settings">
                        <span className="icon">⏱</span>
                        <span>5 s</span>
                        <span className="dot">•</span>
                        <span className="icon">🖼️</span>
                        <span>16:9</span>
                    </div>

                    <div className="video-actions">
                        <span className="action-icon">💬</span>
                        <span className="action-icon">❤️</span>
                        <span className="action-icon">🔗</span>
                        <span className="action-icon">⬇️</span>
                    </div>
                </div>
            </div>
        </>
    );
};

export default VideoContent;