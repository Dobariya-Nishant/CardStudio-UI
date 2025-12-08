import React, { useRef } from "react";
import "./PrintPopup.css";

const PrintPopup = ({ isOpen, onClose, cardData }) => {
    const printRef = useRef();

    if (!isOpen) return null;

    const handlePrint = () => {
        const printContents = printRef.current.innerHTML;
        const printWindow = window.open("", "", "width=800,height=600");
        printWindow.document.write(`
      <html>
        <head>
          <title>Print Card</title>
        </head>
        <body>
          ${printContents}
        </body>
      </html>
    `);
        printWindow.document.close();
        printWindow.print();
    };

    return (
        <div className="print-popup-overlay">
            <div className="print-popup-box">
                <button className="print-popup-close" onClick={onClose}>✕</button>
                <h2 className="print-popup-title">PRINT CARD</h2>
                <hr />

                <div className="print-popup-section">
                    <h3>What Size You Need To Print</h3>
                    <div className="print-sizes">
                        <div className="print-size">A3 <br /> 29.7 x 42cm</div>
                        <div className="print-size">A2 <br /> 42 x 59.4cm</div>
                        <div className="print-size">A1 <br /> 59.4 x 84.1cm</div>
                    </div>
                    <div ref={printRef}>
                        <img
                            src={cardData?.image}
                            alt="Card Preview"
                            style={{ maxWidth: "100%", margin: "20px 0" }}
                        />
                    </div>
                    <button
                        className="print-btn"
                        onClick={handlePrint}
                    //onClick={() => window.print()}
                    >
                        Print
                    </button>
                </div>
            </div>
        </div>
    );
};

export default PrintPopup;
