import React from "react";
import Footer from "../components/Footer";
import "./AboutUS.css";
import { useNavigate } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
import { FaRegSmile, FaShapes, FaEdit, FaUser } from "react-icons/fa";
import gifttreerightbottom from "../../assets/gifttreerightbottom.png"
import FaRegEdit from "../../assets/FaRegEdit.png";
import FaUsers from "../../assets/FaUsers.png";
import FaCloudDownloadAlt from "../../assets/FaCloudDownloadAlt.png";
import FaCalendarCheck from "../../assets/FaCalendarCheck.png";
import FaGift from "../../assets/FaGift.png";
import featurerightbottom from "../../assets/featurerightbottom.png"
import Vision from "../../assets/Vision.png"
import img1 from "../../assets/img1.png";
import img2 from "../../assets/img2.png";
import david from "../../assets/david.png"
import james from "../../assets/james.png"
import sophia from "../../assets/sophia.png"
import olivia from "../../assets/olivia.png"
import michael from "../../assets/michael.png"
import Wedding from "../../assets/Wedding.png"

const AboutUS = () => {
    const features = [
        {
            icon: <FaRegSmile />,
            title: "Simplicity",
            desc: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's.",
        },
        {
            icon: <FaShapes />,
            title: "Variety",
            desc: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
        },
        {
            icon: <FaEdit />,
            title: "Exciting Design",
            desc: "When an unknown printer took a galley of type and scrambled it to make a type specimen book.",
        },
        {
            icon: <FaUser />,
            title: "Personalisation",
            desc: "It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.",
        },
    ];

    const testimonials = [
        {
            name: "Emma Johnson",
            title: "Marketing Director",
            text: "“This platform made it incredibly easy to create and send personalized greeting cards. The designs are absolutely stunning, and the customization options allow for a truly unique touch. I’ve used it for multiple occasions, and every time, the response has been amazing!”",
            img: david,
        },
        {
            name: "David Smith",
            title: "CEO, Tech Innovations",
            text: "A fantastic tool for businesses and individuals alike! The drag- and - drop editor is so intuitive that even someone with no design experience can create a professional - looking card.Plus, the collaboration feature made it seamless for my team to work together on a company holiday card.",
            img: david,
        },
        {
            name: "James Brown",
            title: "Business Consultant",
            text: "I was surprised by how simple yet powerful this tool is! Within minutes, I designed a perfect greeting card for my clients. The pre-made templates are an excellent starting point, and the ability to tweak every detail gives me full creative control.",
            img: james,
        },
        {
            name: "Sophia Martinez",
            title: "Event Planner",
            text: "As an event planner, I need tools that are efficient and easy to use. This platform checks all the boxes! I can create invitations, personalise them, and share them instantly. It has made my job so much easier, and my clients love the professional look!",
            img: sophia,
        },
        {
            name: "Olivia Wilson",
            title: "Creative Designer",
            text: "I have high design standards, and this platform exceeded my expectations. The variety of templates, icons, and fonts make it possible to create something truly unique. Whether it’s a business thank-you card or a personal greeting, I always get compliments on my designs!",
            img: olivia,
        },
        {
            name: "Michael Lee",
            title: "Small Business Owner",
            text: "Running a small business means every interaction with customers counts. This service has made it so easy to send personalised thank-you cards, holiday greetings, and even promotional offers. My customers appreciate the extra effort, and it helps build lasting relationships.",
            img: michael,
        },
    ];

    const navigate = useNavigate();
    const products = [
        { id: 1, title: "How to Plan a Wedding", desc: "Lorem ipsum dolor sit amet, consectetur enim adipiscing elit, sed do eiusmod tempor labore incididunt ut labore et dolore.", date: "By 21 June 2023 | Friday", img: Wedding },
        { id: 2, title: "How to Plan a Wedding", desc: "Lorem ipsum dolor sit amet, consectetur enim adipiscing elit, sed do eiusmod tempor labore incididunt ut labore et dolore.", date: "By 21 June 2023 | Friday", img: Wedding },
        { id: 3, title: "How to Plan a Wedding", desc: "Lorem ipsum dolor sit amet, consectetur enim adipiscing elit, sed do eiusmod tempor labore incididunt ut labore et dolore.", date: "By 21 June 2023 | Friday", img: Wedding },
        { id: 4, title: "How to Plan a Wedding", desc: "Lorem ipsum dolor sit amet, consectetur enim adipiscing elit, sed do eiusmod tempor labore incididunt ut labore et dolore.", date: "By 21 June 2023 | Friday", img: Wedding },
    ];


    return (
        <>
            <div className="container">
                <div className="buygift-header">
                    <h1>ABOUT US</h1>
                    <p>Home &gt; About us</p>
                </div>
                <img src={gifttreerightbottom} alt="Leaf" className="gifttreerightbottom" />
            </div>

            <div className="abouts-section">
                <h2>GO CREATIVE GO GREETINGS!</h2>
                <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. <br />
                    Lorem Ipsum has been the industry's standard dummy text ever since the <br />
                    1500s, when an unknown printer took a galley of type and scrambled it to make <br />
                    a type specimen book. </p>
                <div className="abouts-grid">
                    <div className="about-box">
                        <div className="icon"><img src={FaRegEdit} alt="Drag-And-Drop Editor" className="icon" /></div>
                        <h4>Drag-And-Drop Editor</h4>
                        <p>Create stunning greeting cards effortlessly with our user-friendly drag-and-drop editor. No design skills needed—just creativity!</p>
                    </div>
                    <div className="about-box">
                        <div className="icon"><img src={FaUsers} alt="Collaborate With Teams" className="icon" /></div>
                        <h4>Collaborate With Teams</h4>
                        <p>Work with friends, family, or colleagues to design the perfect card. Share ideas and make it special!</p>
                    </div>
                    <div className="about-box">
                        <div className="icon"><img src={FaCloudDownloadAlt} alt="Save And Share Anywhere" className="icon" /></div>
                        <h4>Save And Share Anywhere</h4>
                        <p>Instantly download, save, and share your cards across social media, email, or print them for a personal touch.</p>
                    </div>
                </div>
                <div className="abouts-grid-center">
                    <div className="about-box">
                        <div className="icon"><img src={FaCalendarCheck} alt="Manage Your Event" className="icon" /></div>
                        <h4>Manage Your Event</h4>
                        <p>Plan and organize events seamlessly by sending invites and tracking responses—all in one place!</p>
                    </div>
                    <div className="about-box">
                        <div className="icon"><img src={FaGift} alt="Buy A Gift" className="icon" /></div>
                        <h4>Buy A Gift</h4>
                        <p>Pair your card with the perfect gift! Choose from thoughtful options and send love in a few clicks.</p>
                    </div>
                </div>
                <img src={featurerightbottom} alt="Leaf" className="featurerightbottom" />
            </div>

            <div className="about-how-it-works-wrapper">
                <div className="about-how-it-works">
                    <div className="about-how-it-works-right">
                        <div className="img-right">
                            <img src={Vision} alt="Card 3" />
                        </div>
                    </div>
                    <div className="about-how-it-works-left">
                        <h3 className="about-section-title">CARD STUDIO VISION!</h3>
                        <div className="about-step-card">
                            <div>
                                <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
                            </div>
                        </div>
                        <div className="about-step-card">
                            <div>
                                <p>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.  </p>
                            </div>
                        </div>
                        <div className="about-step-card">
                            <div>
                                <p>On the other hand, we denounce with righteous indignation and dislike men who are so beguiled and demoralized by the charms of pleasure of the moment.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="aboutus-section">
                {/* <img src={gifttreerightbottom} alt="Leaf" className="leaf-decor" /> */}
                <div className="aboutus-heading">
                    <h2>
                        BRING JOY AND EXCITEMENT TO ALL THE <br />
                        IMPORTANT MOMENTS... BIG AND SMALL
                    </h2>
                </div>

                <div className="aboutus-features-grid">
                    {features.map((item, index) => (
                        <div className="feature-card" key={index}>
                            <div className="feature-icon">{item.icon}</div>
                            <h3>{item.title}</h3>
                            <p>{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>

            <div className="aboutus-section2">
                <div className="aboutus-text">
                    <h2>FOR YOU, FROM YOU</h2>
                    <p>
                        Lorem Ipsum has been the industry's standard dummy text of the
                        printing and typesetting industry ever since the 1500s, when an
                        unknown printer took a galley of type and scrambled it to make a type
                        specimen book.
                    </p>
                    <p>
                        It has survived not only five centuries, but also the leap into
                        electronic typesetting, remaining essentially unchanged. It was
                        popularised in the 1960s with the release of Letraset sheets
                        containing.
                    </p>
                    <p>
                        On the other hand, we denounce with righteous indignation and dislike
                        men who are so beguiled and demoralized by the charms of pleasure of
                        the moment, so blinded by desire,
                    </p>
                </div>
                <div className="aboutus-images">
                    <img src={img1} alt="Main" className="main-img" />
                    <img src={img2} alt="Small" className="small-img" />
                </div>
                {/* <img src={gifttreerightbottom} alt="Leaf" className="decor-leaf" />*/}
                <img src={gifttreerightbottom} alt="Branch" className="decor-branch" />
            </div>

            <section className="testimonials">
                <div className="aboutus-heading">
                    <h2 className="section-title">WHAT OUR USERS SAY</h2>
                </div>
                <div className="testimonial-cards">
                    {testimonials.map((t, i) => (
                        <div className="testimonial-card" key={i}
                            style={{
                                marginTop: `${i % 2 === 0 ? '20px' : '-20px'}` // alternate up-down
                            }}
                        >
                            <div className="user-info">
                                <img src={t.img} alt={t.name} className="user-img" />
                                <div>
                                    <h4 className="user-name">{t.name}</h4>
                                    <p className="user-title">{t.title}</p>
                                </div>
                            </div>
                            <p className="testimonial-text">"{t.text}"</p>
                        </div>
                    ))}
                </div>
            </section>

            <div className="testimonials">
                <div className="aboutus-heading">
                    <h2 className="section-title">OUR BLOG</h2>
                </div>
                <div className="buygift-container">
                    <div className="about-blog-product-grid">
                        {products.map((p) => (
                            <div key={p.id} className="product-card">
                                <img src={p.img} alt={p.title} />
                                <h3>{p.title}</h3>
                                <span>{p.desc}</span>
                                <div><span style={{ color: "#606060" }}>{p.date}</span></div>
                                <button
                                    className="blog-arrow-btn"
                                    onClick={() => navigate(`/blog-detail/1`)}
                                >
                                    <FiArrowUpRight />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <Footer />
        </>
    );
};
export default AboutUS;
