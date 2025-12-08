import React from "react";
import adsimage from "../../../../assets/GreetingCard/ads-image.png";

const VideoPagePreview = () => {
  return (
    // page-preview
    <aside className=" video-right-sidebar">
      <style>
        {`
          .video-right-sidebar {
            margin-left: 65%;
            width: 280px;
            background-color: transparent;
            padding: 10px;
            font-family: 'Inter', sans-serif;
          }

          .ad-section {
            background: #fff;
            border-radius: 12px;
            padding: 12px;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
          }

          .ad-title {
            font-size: 13px;
            font-weight: 500;
            color: #333;
            margin-bottom: 10px;
            padding-left: 4px;
          }

          .ad-image-box {
            border-radius: 12px;
            overflow: hidden;
          }

          .ad-image {
            width: 100%;
            height: auto;
            border-radius: 12px;
            display: block;
            transition: transform 0.3s ease;
          }

          .ad-image:hover {
            transform: scale(1.03);
          }

          /* ✅ Optional: make it responsive */
          @media (max-width: 900px) {
            .video-right-sidebar {
              width: 100%;
              padding: 0;
              margin-top: 20px;
            }

            .ad-section {
              box-shadow: none;
              border-radius: 10px;
              padding: 10px;
            }

            .ad-image {
              border-radius: 8px;
            }
          }
        `}
      </style>
      <div className="ad-section">
        <h5 className="ad-title">Google and Activatree ads</h5>
        <div className="ad-image-box">
          <img src={adsimage} alt="Advertisement" className="ad-image" />
        </div>
      </div>
    </aside>
  );
};

export default VideoPagePreview;
