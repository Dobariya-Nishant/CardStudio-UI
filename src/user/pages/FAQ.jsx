import React from "react";
import Footer from "../components/Footer";
import gifttreerightbottom from "../../assets/gifttreerightbottom.png"
import gifttopleft from "../../assets/gifttopleft.png"
import featurerightbottom from "../../assets/featurerightbottom.png"
import "./FAQ.css";

const FAQ = () => {
    return (
        <>
            <div className="container">
                <div className="buygift-header">
                    <h1>FAQ</h1>
                    <p>Home &gt; Faq</p>
                </div>
                <img src={gifttreerightbottom} alt="Leaf" className="gifttreerightbottom" />
            </div>
            <div className="buygift-container">
                <img src={gifttopleft} alt="Leaf" className="faq-leaf-top-left" />
                <div className="faq-box">
                    <details>
                        <summary>Lorem Ipsum is Simply Dummy Text Of The Printing?</summary>
                        <p>
                            Lorem Ipsum has been the industry's standard dummy text ever since
                            the 1500s, when an unknown printer took a galley of type and
                            scrambled it to make a type specimen book.
                        </p>
                    </details>
                    <details>
                        <summary>It Has Survived Not Only Five Centuries?</summary>
                        <p>
                            Yes, it survived even through electronic typesetting, remaining
                            essentially unchanged.
                        </p>
                    </details>
                    <details>
                        <summary>But Also The Leap Into Electronic Typesetting?</summary>
                        <p>
                            Lorem Ipsum became widely used in desktop publishing and web
                            design.
                        </p>
                    </details>
                    <details>
                        <summary>Excepteur sint occaecat cupidatat non proident?</summary>
                        <p>
                            When people dislike Lorem Ipsum because it looks too generic.
                        </p>
                    </details>
                    <details>
                        <summary>On the other hand, we denounce with righteous indignation?</summary>
                        <p>
                            When people dislike Lorem Ipsum because it looks too generic.
                        </p>
                    </details>
                    <details>
                        <summary>Dislike men who are so beguiled and demoralized?</summary>
                        <p>
                            When people dislike Lorem Ipsum because it looks too generic.
                        </p>
                    </details>
                    <details>
                        <summary>Which is the same as saying through shrinking from toil and pain?</summary>
                        <p>
                            When people dislike Lorem Ipsum because it looks too generic.
                        </p>
                    </details>
                </div>
                <br />
                <img src={featurerightbottom} alt="Leaf" className="faq-featurerightbottom" />
            </div>
            <Footer />
        </>
    );
};

export default FAQ;
