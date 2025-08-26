
import React, { forwardRef } from 'react';
import Canvass from '../../Canvass';
const CanvasWrapper = forwardRef(({ selectedFont }, ref) => {
    return (
        <>
            <main className="editor-canvas">
                {/* <div className="canvas-container-wrapper"> */}
                <Canvass ref={ref} selectedFont={selectedFont} />
                {/* </div> */}
            </main>
        </>
    );
});

export default CanvasWrapper;
