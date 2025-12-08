import React from "react";
import Footer from "../components/Footer";
import "./Blog.css";
import { FiArrowUpRight } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import gifttreerightbottom from "../../assets/gifttreerightbottom.png"
import Wedding from "../../assets/Wedding.png"
import gifttopleft from "../../assets/gifttopleft.png"
import featurerightbottom from "../../assets/featurerightbottom.png"

const Blog = () => {
    const navigate = useNavigate();
    const products = [
        { id: 1, title: "How to Plan a Wedding", desc: "Lorem ipsum dolor sit amet, consectetur enim adipiscing elit, sed do eiusmod tempor labore incididunt ut labore et dolore.", date: "By 21 June 2023 | Friday", img: Wedding },
        { id: 2, title: "How to Plan a Wedding", desc: "Lorem ipsum dolor sit amet, consectetur enim adipiscing elit, sed do eiusmod tempor labore incididunt ut labore et dolore.", date: "By 21 June 2023 | Friday", img: Wedding },
        { id: 3, title: "How to Plan a Wedding", desc: "Lorem ipsum dolor sit amet, consectetur enim adipiscing elit, sed do eiusmod tempor labore incididunt ut labore et dolore.", date: "By 21 June 2023 | Friday", img: Wedding },
        { id: 4, title: "How to Plan a Wedding", desc: "Lorem ipsum dolor sit amet, consectetur enim adipiscing elit, sed do eiusmod tempor labore incididunt ut labore et dolore.", date: "By 21 June 2023 | Friday", img: Wedding },
        { id: 5, title: "How to Plan a Wedding", desc: "Lorem ipsum dolor sit amet, consectetur enim adipiscing elit, sed do eiusmod tempor labore incididunt ut labore et dolore.", date: "By 21 June 2023 | Friday", img: Wedding },
        { id: 6, title: "How to Plan a Wedding", desc: "Lorem ipsum dolor sit amet, consectetur enim adipiscing elit, sed do eiusmod tempor labore incididunt ut labore et dolore.", date: "By 21 June 2023 | Friday", img: Wedding },
        { id: 7, title: "How to Plan a Wedding", desc: "Lorem ipsum dolor sit amet, consectetur enim adipiscing elit, sed do eiusmod tempor labore incididunt ut labore et dolore.", date: "By 21 June 2023 | Friday", img: Wedding },
        { id: 8, title: "How to Plan a Wedding", desc: "Lorem ipsum dolor sit amet, consectetur enim adipiscing elit, sed do eiusmod tempor labore incididunt ut labore et dolore.", date: "By 21 June 2023 | Friday", img: Wedding },
        { id: 9, title: "How to Plan a Wedding", desc: "Lorem ipsum dolor sit amet, consectetur enim adipiscing elit, sed do eiusmod tempor labore incididunt ut labore et dolore.", date: "By 21 June 2023 | Friday", img: Wedding },
        { id: 10, title: "How to Plan a Wedding", desc: "Lorem ipsum dolor sit amet, consectetur enim adipiscing elit, sed do eiusmod tempor labore incididunt ut labore et dolore.", date: "By 21 June 2023 | Friday", img: Wedding },
        { id: 11, title: "How to Plan a Wedding", desc: "Lorem ipsum dolor sit amet, consectetur enim adipiscing elit, sed do eiusmod tempor labore incididunt ut labore et dolore.", date: "By 21 June 2023 | Friday", img: Wedding },
        { id: 12, title: "How to Plan a Wedding", desc: "Lorem ipsum dolor sit amet, consectetur enim adipiscing elit, sed do eiusmod tempor labore incididunt ut labore et dolore.", date: "By 21 June 2023 | Friday", img: Wedding },
        { id: 13, title: "How to Plan a Wedding", desc: "Lorem ipsum dolor sit amet, consectetur enim adipiscing elit, sed do eiusmod tempor labore incididunt ut labore et dolore.", date: "By 21 June 2023 | Friday", img: Wedding },
        { id: 14, title: "How to Plan a Wedding", desc: "Lorem ipsum dolor sit amet, consectetur enim adipiscing elit, sed do eiusmod tempor labore incididunt ut labore et dolore.", date: "By 21 June 2023 | Friday", img: Wedding },
        { id: 15, title: "How to Plan a Wedding", desc: "Lorem ipsum dolor sit amet, consectetur enim adipiscing elit, sed do eiusmod tempor labore incididunt ut labore et dolore.", date: "By 21 June 2023 | Friday", img: Wedding },
        { id: 16, title: "How to Plan a Wedding", desc: "Lorem ipsum dolor sit amet, consectetur enim adipiscing elit, sed do eiusmod tempor labore incididunt ut labore et dolore.", date: "By 21 June 2023 | Friday", img: Wedding },
    ];

    return (
        <>
            <div className="container">
                <div className="buygift-header">
                    <h1>BLOG</h1>
                    <p>Home &gt; Blog</p>
                </div>
                <img src={gifttreerightbottom} alt="Leaf" className="gifttreerightbottom" />
            </div>
            <div className="buygift-container">
                <img src={gifttopleft} alt="Leaf" className="blog-leaf-top-left" />
                <div className="blog-product-grid">
                    {products.map((p) => (
                        <div key={p.id} className="product-card">
                            <img src={p.img} alt={p.title} />
                            <h3>{p.title}</h3>
                            <span>{p.desc}</span>
                            <div><span style={{ color: "#616161ff" }}>{p.date}</span></div>
                            <button
                                className="blog-arrow-btn"
                                onClick={() => navigate(`/blog-detail/1`)}
                            >
                                <FiArrowUpRight />
                            </button>
                        </div>
                    ))}
                </div>
                <img src={featurerightbottom} alt="Leaf" className="blog-featurerightbottom" />
            </div>
            <br />
            <Footer />
        </>
    );
};

export default Blog;
