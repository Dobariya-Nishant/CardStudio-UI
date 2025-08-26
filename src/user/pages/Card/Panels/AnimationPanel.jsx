import React from 'react';

const AnimationPanel = ({ canvasRef }) => {

    const animationOptions = [
        { label: "None", style: "none" },
        { label: "Typewriter", style: "typewriter" },
        { label: "Ascend", style: "ascend" },
        { label: "Shift", style: "shift" },
        { label: "Merge", style: "merge" },
        { label: "Block", style: "block" },
        { label: "Burst", style: "burst" },
        { label: "Bounce", style: "bounce" },
        { label: "Roll", style: "roll" },
        { label: "Skate", style: "skate" },
        { label: "Spread", style: "spread" },
        { label: "Clarify", style: "clarify" },
    ];

    const handleAnimationClick = (style) => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const activeObject = canvas.getActiveObject();
        if (activeObject && activeObject.type === "i-text") {
            activeObject.set("animationStyle", style);
            applyTextAnimation(activeObject, style);
        }
    };

    const applyTextAnimation = (textObject, style) => {
        if (!textObject) return;

        const canvas = textObject.canvas;
        switch (style) {
            case "bounce":
                bounceAnimation(textObject);
                break;
            case "roll":
                rollAnimation(textObject);
                break;
            case "typewriter":
                typewriterAnimation(textObject);
                break;
            case "ascend":
                ascendAnimation(textObject);
                break;
            case "shift":
                shiftAnimation(textObject);
                break;
            case "merge":
                mergeAnimation(textObject);
                break;
            case "block":
                blockAnimation(textObject);
                break;
            case "burst":
                burstAnimation(textObject);
                break;
            case "skate":
                skateAnimation(textObject);
                break;
            case "spread":
                spreadAnimation(textObject);
                break;
            case "clarify":
                clarifyAnimation(textObject);
                break;
            default:
                textObject.animate('top', textObject.top, {
                    duration: 0,
                    onChange: canvas.renderAll.bind(canvas)
                });
                break;
        }
    };

    const linear = (t) => t;
    const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
    const easeInCubic = (t) => t * t * t;

    function typewriterAnimation(object) {
        if (!object) return;

        const fullText = object.text;
        const canvas = object.canvas;
        let i = 0;

        object.set("text", "");
        canvas?.renderAll();

        const interval = setInterval(() => {
            if (i < fullText.length) {
                object.set("text", object.text + fullText[i]);
                canvas?.renderAll();
                i++;
            } else {
                clearInterval(interval);
            }
        }, 60);
    }

    function ascendAnimation(object) {
        if (!object) return;

        const originalTop = object.top;
        const offset = 40;
        const duration = 600;
        const startTime = performance.now();

        function animate(time) {
            const progress = Math.min((time - startTime) / duration, 1);
            const eased = easeOutCubic(progress);
            object.top = originalTop - offset * (1 - eased);
            object.canvas?.renderAll();
            if (progress < 1) requestAnimationFrame(animate);
            else object.top = originalTop;
        }
        requestAnimationFrame(animate);
    }

    function shiftAnimation(object) {
        if (!object) return;

        const originalLeft = object.left;
        const distance = 50;
        const duration = 600;
        const startTime = performance.now();

        function animate(time) {
            const progress = Math.min((time - startTime) / duration, 1);
            const eased = easeInOutQuad(progress);
            object.left = originalLeft + distance * (1 - eased);
            object.canvas?.renderAll();
            if (progress < 1) requestAnimationFrame(animate);
            else object.left = originalLeft;
        }
        requestAnimationFrame(animate);
    }

    function mergeAnimation(object) {
        if (!object) return;

        const originalScale = object.scaleX || 1;
        object.scaleX = 0;
        object.scaleY = 0;

        const duration = 500;
        const startTime = performance.now();

        function animate(time) {
            const progress = Math.min((time - startTime) / duration, 1);
            const eased = easeOutCubic(progress);
            object.scaleX = originalScale * eased;
            object.scaleY = originalScale * eased;
            object.canvas?.renderAll();
            if (progress < 1) requestAnimationFrame(animate);
        }

        requestAnimationFrame(animate);
    }

    function blockAnimation(object) {
        if (!object) return;

        object.opacity = 0;
        const duration = 500;
        const startTime = performance.now();

        function animate(time) {
            const progress = Math.min((time - startTime) / duration, 1);
            object.opacity = progress;
            object.canvas?.renderAll();
            if (progress < 1) requestAnimationFrame(animate);
        }

        requestAnimationFrame(animate);
    }

    function burstAnimation(object) {
        if (!object) return;

        const originalScale = object.scaleX || 1;
        const duration = 400;
        const startTime = performance.now();

        function animate(time) {
            const progress = Math.min((time - startTime) / duration, 1);
            const scale = 1 + 0.5 * Math.sin(progress * Math.PI);
            object.scaleX = originalScale * scale;
            object.scaleY = originalScale * scale;
            object.canvas?.renderAll();

            if (progress < 1) requestAnimationFrame(animate);
            else {
                object.scaleX = originalScale;
                object.scaleY = originalScale;
            }
        }

        requestAnimationFrame(animate);
    }

    function skateAnimation(object) {
        if (!object) return;

        const originalLeft = object.left;
        const originalAngle = object.angle || 0;
        const distance = 60;
        const rotate = 15;
        const duration = 600;
        const startTime = performance.now();

        function animate(time) {
            const progress = Math.min((time - startTime) / duration, 1);
            const eased = easeOutCubic(progress);
            object.left = originalLeft + distance * eased;
            object.angle = originalAngle + rotate * eased;
            object.canvas?.renderAll();
            if (progress < 1) requestAnimationFrame(animate);
            else {
                object.left = originalLeft;
                object.angle = originalAngle;
            }
        }

        requestAnimationFrame(animate);
    }

    function spreadAnimation(object) {
        if (!object) return;

        const originalScale = object.scaleX || 1;
        const scaleUp = originalScale * 1.3;
        const duration = 300;
        const startTime = performance.now();

        function animate(time) {
            const progress = Math.min((time - startTime) / duration, 1);
            const eased = easeOutCubic(progress);
            const scale = originalScale + (scaleUp - originalScale) * (1 - Math.abs(0.5 - eased) * 2);
            object.scaleX = scale;
            object.scaleY = scale;
            object.canvas?.renderAll();
            if (progress < 1) requestAnimationFrame(animate);
            else {
                object.scaleX = originalScale;
                object.scaleY = originalScale;
            }
        }

        requestAnimationFrame(animate);
    }

    function clarifyAnimation(object) {
        if (!object) return;

        const originalTop = object.top;
        object.opacity = 0;
        const offset = 20;
        const duration = 500;
        const startTime = performance.now();

        function animate(time) {
            const progress = Math.min((time - startTime) / duration, 1);
            object.opacity = progress;
            object.top = originalTop - offset * (1 - progress);
            object.canvas?.renderAll();
            if (progress < 1) requestAnimationFrame(animate);
            else object.top = originalTop;
        }

        requestAnimationFrame(animate);
    }

    function bounceAnimation(object) {
        if (!object) return;

        const originalTop = object.top;
        const amplitude = 20;
        const duration = 500;
        const startTime = performance.now();

        function animate(time) {
            const elapsed = time - startTime;
            const progress = elapsed / duration;

            if (progress < 1) {
                object.top = originalTop - amplitude * Math.sin(progress * Math.PI);
                object.canvas?.renderAll();
                requestAnimationFrame(animate);
            } else {
                object.top = originalTop;
                object.canvas?.renderAll();
            }
        }

        requestAnimationFrame(animate);
    }

    const easeInOutQuad = (t) => {
        return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
    };
    function rollAnimation(object) {
        if (!object) return;

        const startAngle = object.angle || 0;
        const endAngle = startAngle + 360;
        const duration = 1000;
        const startTime = performance.now();

        function animate(time) {
            const elapsed = time - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easedProgress = easeInOutQuad(progress);

            object.angle = startAngle + (endAngle - startAngle) * easedProgress;
            object.canvas?.renderAll();

            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        }

        requestAnimationFrame(animate);
    }

    return (
        <>
            <div className="animate-container">
                <h4 className="title">Text Animate</h4>
                <div className="grid">
                    {animationOptions.map((option) => (
                        <div className="animate-option" key={option.label} onClick={() => handleAnimationClick(option.style)}>
                            <div className={`circle ${option.style}`}></div>
                            <div className="label">{option.label}</div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    )
}

export default AnimationPanel;