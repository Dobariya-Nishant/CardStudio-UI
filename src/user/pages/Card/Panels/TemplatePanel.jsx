
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FabricImage, IText, Rect, Textbox } from 'fabric';
import { v4 as uuidv4 } from "uuid";
import { useCard } from "../../../../context/cardContext";
import R1 from "../../../../assets/GreetingCard/R1.png"
import R2 from "../../../../assets/GreetingCard/R2.png"
import A1 from "../../../../assets/GreetingCard/A1.png"
import A2 from "../../../../assets/GreetingCard/A2.png"
import A3 from "../../../../assets/GreetingCard/A3.png"
import A4 from "../../../../assets/GreetingCard/A4.png"
import A5 from "../../../../assets/GreetingCard/Landing_page.png"
import Landing_img_1 from "../../../../assets/GreetingCard/Landing_img_1.png"
import Landing_img_2 from "../../../../assets/GreetingCard/Landing_img_2.png"

import galleryImages_1 from "../../../../assets/GreetingCard/galleryImages_1.png"
import galleryImages_2 from "../../../../assets/GreetingCard/galleryImages_2.png"
import galleryImages_3 from "../../../../assets/GreetingCard/galleryImages_3.png"
import galleryImages_4 from "../../../../assets/GreetingCard/galleryImages_4.png"
import galleryImages_5 from "../../../../assets/GreetingCard/galleryImages_5.png"
import galleryImages_6 from "../../../../assets/GreetingCard/galleryImages_6.png"
import galleryImages_7 from "../../../../assets/GreetingCard/galleryImages_7.png"
import galleryImages_8 from "../../../../assets/GreetingCard/galleryImages_8.png"
import galleryImages_9 from "../../../../assets/GreetingCard/galleryImages_9.png"
import galleryImages_10 from "../../../../assets/GreetingCard/galleryImages_10.png"
import adImage from "../../../../assets/GreetingCard/ad-image.png"

const templateImages = [R1, R2, A1, A2, A3, A4]; //A5,

const TemplatePanel = ({ canvasRef }) => {
    const [template, setTemplate] = useState(templateImages);
    const { state, dispatch } = useCard();

    const setTemplateAsBackground = (url) => {
        const canvas = canvasRef?.current?.getCanvas?.();
        if (!canvas) return;

        const bgObj = canvas.getObjects().find(obj => obj?.isBackgroundImage);
        if (bgObj) canvas.remove(bgObj);

        //canvas.clear();
        // canvas.setWidth(1200);
        // canvas.setHeight(2500);
        // canvas.calcOffset();
        //createEditableLandingPageTemplateWorking(canvas);

        dispatch({
            type: "CHANGE_TEMPLATE",
            payload: {
                cardId: null,
                backGround: null,
                elements: [],
            },
        });

        // FabricImage.fromURL(url).then((img) => {
        //     const imgWidth = img.width;
        //     const imgHeight = img.height;

        //     // Resize canvas to match image size
        //     canvas.setWidth(imgWidth);
        //     canvas.setHeight(imgHeight);
        //     canvas.calcOffset();

        //     // Set image properties
        //     img.set({
        //         selectable: false,
        //         evented: false,
        //         left: 0,
        //         top: 0,
        //         scaleX: 1,
        //         scaleY: 1,
        //         isBackgroundImage: true,
        //     });

        //     canvas.add(img);
        //     canvas.renderAll();

        //     // Optional: update card context (store new template background & reset elements)
        //     dispatch({
        //         type: "CHANGE_TEMPLATE",
        //         payload: {
        //             cardId: null,
        //             backGround: url,
        //             elements: [], // or keep existing if needed
        //         },
        //     });
        // });

        FabricImage.fromURL(url).then((img) => {
            const canvasWidth = canvas.getWidth();
            const canvasHeight = canvas.getHeight();
            img.set({
                selectable: false,
                evented: false,
                scaleX: canvasWidth / img.width,
                scaleY: canvasHeight / img.height,
                left: 0,
                top: 0,
                isBackgroundImage: true,
            });
            canvas.add(img);
            canvas.renderAll();
        });

        // FabricImage.fromURL(url).then((img) => {
        //     // const canvasWidth = canvas.getWidth();
        //     // const canvasHeight = canvas.getHeight();

        //     const imgWidth = img.width;
        //     const imgHeight = img.height;
        //     canvas.setWidth(imgWidth);
        //     canvas.setHeight(imgHeight);
        //     canvas.calcOffset();
        //     canvas.renderAll();

        //     img.set({
        //         selectable: false,
        //         evented: false,
        //         // scaleX: canvasWidth / img.width,
        //         // scaleY: canvasHeight / img.height,

        //         scaleX: canvas.getWidth() / img.width,
        //         scaleY: canvas.getHeight() / img.height,
        //         left: 0,
        //         top: 0,
        //         isBackgroundImage: true,
        //     });
        //     canvas.add(img);
        //     canvas.renderAll();
        // });

        if (!state?.elements) return;

        for (const element of state?.elements) {
            if (element.type === "i-text") {
                const text = new IText(element?.text, {
                    id: element?.id ?? uuidv4(),
                    ...(element?.left && { left: element?.left }),
                    ...(element?.top && { top: element?.top }),
                    ...(element?.fontSize && { fontSize: element?.fontSize }),
                    ...(element?.fill && { fill: element?.fill }),
                    ...(element?.fontFamily && { fontFamily: element?.fontFamily }),
                    ...(element?.angle && { angle: element?.angle }),
                    ...(element?.scaleX && { scaleX: element?.scaleX }),
                    ...(element?.scaleY && { scaleY: element?.scaleY }),
                });
                canvas.add(text);
            }
            if (element.type === "image") {
                FabricImage.fromURL(element?.src).then((img) => {
                    img.scaleToWidth(element?.img_width);
                    img.scaleToHeight(element?.img_height);
                    img.set({
                        id: element?.id ?? uuidv4(),
                        ...(element?.src && { src: element?.src }),
                        ...(element?.img_width && { img_width: element?.img_width }),
                        ...(element?.img_height && { img_height: element?.img_height }),
                        ...(element?.left && { left: element?.left }),
                        ...(element?.top && { top: element?.top }),
                        ...(element?.angle && { angle: element?.angle }),
                        ...(element?.scaleX && { scaleX: element?.scaleX }),
                        ...(element?.scaleY && { scaleY: element?.scaleY }),
                    });
                    canvas.add(img);
                });
            }
        }
    };

    // Example template loader
    // const createEditableLandingPageTemplate1 = (canvas) => {

    //     // 1. Add background rectangle (optional)
    //     const bg = new Rect({
    //         width: canvas.getWidth(),
    //         height: canvas.getHeight(),
    //         fill: "#fff",
    //         selectable: false
    //     });
    //     canvas.add(bg);

    //     // 2. Add editable heading
    //     const heading = new IText("Carino Sans Font", {
    //         left: 150,
    //         top: 100,
    //         fontSize: 48,
    //         fontWeight: 'bold',
    //         fill: '#000',
    //         fontFamily: 'sans-serif',
    //     });
    //     canvas.add(heading);

    //     // 3. Add subtext
    //     const subtext = new IText("Lorem ipsum dolor sit amet...", {
    //         left: 150,
    //         top: 160,
    //         fontSize: 18,
    //         fill: '#555',
    //         fontFamily: 'sans-serif',
    //     });
    //     canvas.add(subtext);

    //     // 4. Add a button (rectangle + text)
    //     const buttonBg = new Rect({
    //         left: 150,
    //         top: 210,
    //         width: 150,
    //         height: 40,
    //         fill: "#000",
    //         rx: 5,
    //         ry: 5,
    //     });
    //     const buttonText = new IText("Get a Font", {
    //         left: 170,
    //         top: 220,
    //         fontSize: 16,
    //         fill: "#fff",
    //         fontFamily: 'sans-serif',
    //     });
    //     canvas.add(buttonBg);
    //     canvas.add(buttonText);
    // };

    const createEditableLandingPageTemplateWorking = (canvas) => {

        canvas.clear();
        canvas.setWidth(1200);
        canvas.setHeight(2500);
        canvas.calcOffset();

        // NAVIGATION BAR
        // Left: Logo or Title
        canvas.add(
            new IText("F My Font", {
                left: 150,
                top: 40,
                fontSize: 30,
                fontWeight: 'bold',
                fontFamily: 'cursive',
                fill: '#000',
                selectable: true,
            })
        );

        // Right: Navigation links
        const navLinks = ["Home", "About Font", "Font Family", "Font Designer", "Gallery"];
        const spacing = 100;
        let startX = 700;

        navLinks.forEach((label, index) => {
            canvas.add(
                new IText(label, {
                    left: startX + index * spacing,
                    top: 42,
                    fontSize: 14,
                    fill: '#000',
                    fontFamily: 'sans-serif',
                    selectable: true,
                })
            );
        });

        // 1. Title: Carino Sans Font 
        const title = new IText("Carino Sans Font", {
            left: 350,
            top: 150,
            fontSize: 48,
            fontWeight: 'bold',
            fontFamily: 'serif',
            fill: '#000',
        });
        canvas.add(title);

        // 2. Subtitle text
        const subtitleText = `   Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do\n` +
            `eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim\n` +
            `                                    ad minim veniam,`;

        const subtitle = new Textbox(subtitleText, {
            left: 350,
            top: 220,
            width: 800,
            fontSize: 18,
            fill: '#666',
            fontFamily: 'sans-serif',
            textAlign: 'left',
            editable: true,
            selectable: true,
        });
        canvas.add(subtitle);

        // 3. Button: "Get a Font"
        const buttonBg = new Rect({
            left: 530,
            top: 300,
            width: 140,
            height: 40,
            rx: 5,
            ry: 5,
            fill: '#000',
        });
        const buttonText = new IText("Get a Font", {
            left: 560,
            top: 310,
            fontSize: 16,
            fill: '#fff',
            fontFamily: 'sans-serif',
        });
        canvas.add(buttonBg);
        canvas.add(buttonText);

        // 4. Section: About Font (title + paragraph)
        canvas.add(
            new IText("About Font", {
                left: 150,
                top: 400,
                fontSize: 26,
                fontWeight: 'bold',
                fill: '#000',
            })
        );
        const aboutLines = [
            "Carino is a stunning classy modern bold all-caps sans serif",
            "that comes in three beautiful weights to complement every",
            "project you're working on. Use to create beautiful headings,",
            "gorgeous invitations, stunning logos, and so much more!!",
            "Perfect for displays, headers, invitations, save the dates,",
            "weddings, and so much more, Carino will become a playful",
            "staple in your font library!"
        ];

        aboutLines.forEach((line, i) => {
            canvas.add(
                new IText(line, {
                    left: 150,
                    top: 440 + i * 24,
                    fontSize: 16,
                    fill: '#555',
                })
            );
        });

        // //5. Add placeholder image (CARINO leafy image on right)
        // FabricImage.fromURL(Landing_img_1).then((img) => {
        //     img.set({
        //         left: 650,
        //         top: 400,
        //         scaleX: 0.5,
        //         scaleY: 0.5,
        //         selectable: true,
        //     });
        //     canvas.add(img);
        // });

        FabricImage.fromURL(Landing_img_1).then((img) => {
            img.set({
                left: 650,
                top: 400,
                scaleX: 0.5,
                scaleY: 0.5,
                selectable: true,
                hasControls: false,
                hasBorders: false,
                hoverCursor: 'pointer',
            });

            // ✅ Give it an ID so we can find it later
            img.customId = 'landing-image';

            // ✅ Add click event to trigger file upload
            img.on('mousedown', () => {
                document.getElementById('replaceImageInput').click();
            });

            canvas.add(img);
        });

        // 6. Why Sans Font is Effective
        canvas.add(
            new IText("Why Sans Font is Effective", {
                left: 350,
                top: 650,
                fontSize: 24,
                fontWeight: 'bold',
                fill: '#000',
            })
        );
        const effectiveText = `Lorem ipsum dolor sit amet, consectetur adipiscing elit,\nsed do eiusmod tempor incididunt ut labore et dolore magna aliqua.\nUt enim ad minim veniam, quis nostrud exercitation ullamco laboris\nnisi ut aliquip ex ea commodo consequat. Duis aute irure dolor\nin reprehenderit in voluptate velit esse cillum dolore eu fugiat\nnulla pariatur. Excepteur sint occaecat cupidatat non proident,\nsunt in culpa qui officia deserunt mollit anim id est laborum.`;
        canvas.add(
            new Textbox(effectiveText, {
                left: 150,
                top: 690,
                width: 800,
                fontSize: 16,
                fill: '#444',
                fontFamily: 'sans-serif',
                textAlign: 'center',
                editable: true,
                selectable: true,
            })
        );

        // 7. About Font Family
        canvas.add(
            new IText("About Font Family", {
                left: 150,
                top: 880,
                fontSize: 24,
                fontWeight: 'bold',
                fill: '#000',
            })
        );

        const aboutText = `Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.`;
        canvas.add(
            new Textbox(aboutText, {
                left: 150,
                top: 920,
                width: 400,
                fontSize: 12,
                fill: '#444',
                fontFamily: 'sans-serif',
                textAlign: 'left',
                editable: true,
                selectable: true,
            })
        );

        // Example 3 text boxes
        const fontFamilyBoxes = [
            { label: "Cario Sans Regular", text: "Lorem ipsum dolor sit amet, consectetur \n adipiscing elit, sed do eiusmod tempor" },
            { label: "Cario Sans Semibold", text: "Lorem ipsum dolor sit amet, consectetur \n adipiscing elit, sed do eiusmod tempor" },
            { label: "Cario Sans Bold", text: "Lorem ipsum dolor sit amet, consectetur \n adipiscing elit, sed do eiusmod tempor " },
        ];

        fontFamilyBoxes.forEach((box, i) => {
            const x = 150 + i * 300;
            const y = 970;

            canvas.add(
                new Rect({
                    left: x,
                    top: y,
                    width: 280,
                    height: 80,
                    fill: "#f9f9f9",
                    stroke: "#ccc",
                    strokeWidth: 1,
                    rx: 5,
                    ry: 5,
                })
            );

            canvas.add(
                new IText(box.label, {
                    left: x + 10,
                    top: y + 10,
                    fontSize: 16,
                    fill: '#000',
                    fontWeight: 'bold',
                })
            );

            canvas.add(
                new IText(box.text, {
                    left: x + 10,
                    top: y + 35,
                    fontSize: 12,
                    fill: '#666',
                })
            );
        });

        //8. Font Designer section
        canvas.add(
            new IText("Font Designer", {
                left: 650,
                top: 1070,
                fontSize: 22,
                fontWeight: 'bold',
                fill: '#000',
            })
        );

        const fontDesignerText = `Welcome to Kaligra, a premium type foundry and graphic design studio\nfounded in 2017. Our passion for creating unique designs has earned us\na reputation as a leading source for high-quality font graphic templates.\n\nWe work with a select group of clients, including high-profile global brands\nsuch as Lbrands, McDonald’s, and Wecasa Paris. Our approach to graphic\ndesign is a reflection of our commitment to excellence.\n\nWe draw custom fonts for each project we work on, infusing our own artistic\nsensibility into every design. Our fonts are designed to be strong and distinctive,\nwith a focus on creating elegant and chic typography.\n\nWhile we don’t offer many weights, you’ll find a wide variety of glyph alternates\nthat allow you to create custom designs that are as unique as you are.\n\nAt Kaligra, we pride ourselves on providing our clients with the highest quality\nproducts and services, ensuring that every design project is a true work of art.\n\nThank you for choosing Kaligra – we look forward to helping you bring your\ncreative vision to life.`;
        canvas.add(
            new Textbox(fontDesignerText, {
                left: 650,
                top: 1100,
                width: 480,
                fontSize: 14,
                fill: '#444',
                fontFamily: 'sans-serif',
                textAlign: 'left',
                editable: true,
                selectable: true,
            }
            )
        );

        // FabricImage.fromURL(Landing_img_2).then((img) => {
        //     img.set({
        //         left: 150,
        //         top: 1070,
        //         scaleX: 0.7,
        //         scaleY: 0.7,
        //         selectable: true,
        //     });
        //     canvas.add(img);
        // });

        FabricImage.fromURL(Landing_img_2).then((img) => {
            img.set({
                left: 150,
                top: 1070,
                scaleX: 0.7,
                scaleY: 0.7,
                selectable: true,
                hasControls: false,
                hasBorders: false,
                hoverCursor: 'pointer',
            });
            img.customId = 'second-image';
            img.on('mousedown', () => {
                document.getElementById('replaceSecondImageInput').click();
            });

            canvas.add(img);
        });


        // 9. Title: Font Gallery
        canvas.add(
            new IText("Font Gallery", {
                left: 150,
                top: 1580,
                fontSize: 22,
                fontWeight: 'bold',
                fill: '#000',
            })
        );

        const galleryImages = [
            galleryImages_1, // 1: Carino
            galleryImages_2, // 2: Character set
            galleryImages_3, // 3: Carino styles
            galleryImages_4, // 4: Indoor tall image

            galleryImages_5, // 5: Flash sale
            galleryImages_6, // 6: Delicious Food
            galleryImages_10, // 7: Happy Birthday (tall)

            galleryImages_7, // 8: Hamburger
            galleryImages_8, // 9: Tropical Festival
            galleryImages_9 // 10: Orange text image
        ];

        const layout = [
            // Row 1: 3 square + 1 tall
            { left: 150, top: 1630, scaleX: 0.50, scaleY: 0.50 },   // 1
            { left: 360, top: 1630, scaleX: 0.50, scaleY: 0.50 },  // 2
            { left: 570, top: 1630, scaleX: 0.50, scaleY: 0.50 },  // 3
            { left: 780, top: 1630, scaleX: 0.50, scaleY: 0.50 },  // 4 (tall)

            // Row 2: 2 horizontal + 1 tall (right under image 4)
            { left: 150, top: 1850, scaleX: 0.6, scaleY: 0.50 },    // 5 (wide)
            { left: 465, top: 1850, scaleX: 0.5, scaleY: 0.50 },   // 6 (wide)
            { left: 780, top: 1920, scaleX: 0.50, scaleY: 0.60 },  // 7 (tall, birthday)

            // Row 3: 3 square
            { left: 150, top: 2020, scaleX: 0.50, scaleY: 0.55 },   // 8
            { left: 360, top: 2020, scaleX: 0.50, scaleY: 0.55 },  // 9
            { left: 570, top: 2020, scaleX: 0.50, scaleY: 0.55 }   // 10
        ];

        galleryImages.forEach((imgSrc, index) => {
            const { left, top, scaleX, scaleY } = layout[index];
            FabricImage.fromURL(imgSrc).then((img) => {
                img.set({
                    left,
                    top,
                    scaleX,
                    scaleY,
                    selectable: false,
                });
                canvas.add(img);
            });
        });


        // 10. Footer Section
        const footerTop = 2400;

        canvas.add(
            new IText("© 2025 ALL RIGHTS RESERVED.", {
                left: 150,
                top: footerTop,
                fontSize: 12,
                fill: "#777",
                fontFamily: "sans-serif",
            })
        );

        canvas.add(
            new IText("F My Font", {
                left: 550,
                top: 2300,
                fontSize: 18,
                fontWeight: "bold",
                fill: "#000",
                fontFamily: "serif",
            })
        );

        canvas.add(
            new IText("info@mysite.com", {
                left: 550,
                top: footerTop,
                fontSize: 12,
                fill: "#555",
                fontFamily: "sans-serif",
            })
        );

        const socialIcons = ["📷", "✖", "𝔽", "🅱"];

        socialIcons.forEach((icon, i) => {
            canvas.add(
                new IText(icon, {
                    left: 950 + i * 25,
                    top: footerTop,
                    fontSize: 16,
                    fill: "#333",
                    fontFamily: "sans-serif",
                })
            );
        });
    };

    return (
        <>
            <div className="template-section">
                <div className="ad-section">
                    <h3>Google and Activatree ads</h3>
                    <img src={adImage} alt="Ad" className="ad-image" />
                </div>
                <input type="text" placeholder="Search Here" className="search-bar" />
                <div className="section-heading">
                    <span>All Templates</span>
                </div>
                <div className="tag-buttons">
                    <button>Birthday</button>
                    <button>Thank You</button>
                    <button>New Year</button>
                    <button>Wedding</button>
                </div>
                <div className="section-heading">
                    <span>All Templates</span>
                    <a href="/">See all</a>
                </div>
                <div className="template-grid">
                    {template.map((img, i) => (
                        <img
                            key={i}
                            src={img}
                            alt={`template-${i}`}
                            onClick={() => setTemplateAsBackground(img)}
                            style={{ cursor: "pointer", width: "200px" }}
                        />
                    ))}
                </div>
            </div>
        </>
    )
}

export default TemplatePanel;
