import React, { useEffect, useState } from "react";
import "./DownloadPopup.css";
import { jsPDF } from "jspdf";
import giftIcon from "../../../../assets/GreetingCard/giftIcon.png"

const DownloadPopup = ({ open, onClose, canvasRef }) => {
    const [fileName, setFileName] = useState("Cool penguins Birthday Cards");
    const [fileType, setFileType] = useState("");
    const [highRes, setHighRes] = useState(false);
    const [selectedPage, setSelectedPage] = useState("all");
    const [previewImg, setPreviewImg] = useState(null);

    useEffect(() => {
        if (open && canvasRef?.current) {
            const canvas = canvasRef.current.getCanvas?.();
            if (canvas) {
                const dataURL = canvas.toDataURL({
                    format: fileType === "jpg" ? "jpeg" : "png",
                    quality: highRes ? 1 : 0.8,
                });
                setPreviewImg(dataURL);
            }
        }
    }, [open, fileType, highRes, canvasRef]);

    // const handleDownload = () => {
    //     if (!previewImg) return;
    //     const link = document.createElement("a");
    //     link.href = previewImg;
    //     link.download = `${fileName || "card"}.${fileType || "png"}`;
    //     link.click();
    //     onClose();
    // };

    const handleDownload = () => {
        if (!canvasRef?.current) return;
        const canvas = canvasRef.current.getCanvas?.();
        if (!canvas) return;

        if (fileType === "pdf") {
            const pdf = new jsPDF("p", "pt", "a4");
            const imgData = canvas.toDataURL("image/png", 1.0);

            const pdfWidth = pdf.internal.pageSize.getWidth();
            const pdfHeight = pdf.internal.pageSize.getHeight();

            pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);

            pdf.save(`${fileName || "card"}.pdf`);
        } else {
            const dataURL = canvas.toDataURL({
                format: fileType === "jpg" ? "jpeg" : "png",
                quality: highRes ? 1 : 0.8,
            });

            const link = document.createElement("a");
            link.href = dataURL;
            link.download = `${fileName || "card"}.${fileType || "png"}`;
            link.click();
        }

        onClose();
    };


    if (!open) return null;

    return (
        <div className="popup-overlay">
            <div className="popup-box">
                <div className="popup-header">
                    <h3>DOWNLOAD</h3>
                    <button className="close-btn" onClick={onClose}>✕</button>
                </div>

                <div className="divider"></div>

                <div className="popup-content">
                    <label className="input-label">
                        File Name(you can change file name)
                    </label>
                    <input
                        type="text"
                        value={fileName}
                        onChange={(e) => setFileName(e.target.value)}
                    />

                    <div className="gift-section">
                        <img src={giftIcon} alt="gift" />
                        <span>Add a Gift</span>
                    </div>

                    <div className="section">
                        <p className="section-title">File Type:</p>
                        <div className="section-type">
                            <label><input type="radio" value="jpg" checked={fileType === "jpg"} onChange={(e) => setFileType(e.target.value)} /> JPG</label>
                            <label><input type="radio" value="png" checked={fileType === "png"} onChange={(e) => setFileType(e.target.value)} /> PNG</label>
                            <label><input type="radio" value="pdf" checked={fileType === "pdf"} onChange={(e) => setFileType(e.target.value)} /> PDF</label>
                        </div>
                    </div>

                    <div className="section toggle-section">
                        <span>Download High Resolution</span>
                        <label className="switch">
                            <input type="checkbox" checked={highRes} onChange={(e) => setHighRes(e.target.checked)} />
                            <span className="slider"></span>
                        </label>
                    </div>

                    <div className="section">
                        <label className="section-title">Select Pages</label>
                        <select value={selectedPage} onChange={(e) => setSelectedPage(e.target.value)}>
                            <option value="all">All Pages</option>
                            <option value="page1">Page 1</option>
                            <option value="page2">Page 2</option>
                        </select>
                    </div>

                    <button className="download-card-btn" onClick={handleDownload}>Download</button>
                </div>
            </div>
        </div>
    );
};

export default DownloadPopup;
