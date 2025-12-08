import React from "react";
import Footer from "../components/Footer";
import "./BlogDetail.css";
import { useParams } from "react-router-dom";
import gifttreerightbottom from "../../assets/gifttreerightbottom.png"
import BlogImage from "../../assets/BlogImage.png"
import gifttopleft from "../../assets/gifttopleft.png"
import featurerightbottom from "../../assets/featurerightbottom.png"

const products = [
    {
        id: 1,
        title: "How to Plan a Wedding?",
        date: "By 21 June 2023 | Friday",
        img: BlogImage,
        content: `
      Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries.

      ## What is Lorem Ipsum?
      Lorem Ipsum is simply dummy text of the printing and typesetting industry. It has survived not only five centuries but also the leap into electronic typesetting.

      ## Why do we use it?
      It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.

      ## Where does it come from?
      Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in classical Latin literature from 45 BC, making it over 2000 years old.
    `
    }
];

const BlogDetail = () => {
    const { id } = useParams();
    const blog = products.find((b) => b.id === parseInt(id));

    if (!blog) return <h2>Blog not found</h2>;

    return (
        <>
            <div className="container">
                <div className="blog-detail-buygift-header">
                    <h1>BLOG </h1>
                    <p>Home &gt; {blog.title} </p>
                </div>
                <img src={gifttreerightbottom} alt="Leaf" className="gifttreerightbottom" />
            </div>
            <div className="buygift-container">
                {/* <img src={gifttopleft} alt="Leaf" className="blog-leaf-top-left" /> */}
                {/* <div className="blog-product-grid"></div> */}
                <img src={featurerightbottom} alt="Leaf" className="blog-featurerightbottom" />
            </div>
            <div className="blog-detail-buygift-container">
                {/* <div className="blog-detail-container"> */}
                <img src={gifttopleft} alt="Leaf" className="blog-leaf-top-left" />

                <div className="blog-detail-card">
                    <img src={blog.img} alt={blog.title} className="blog-detail-image" />

                    <div className="blog-detail-header">
                        <h2>{blog.title}</h2>
                        <span className="blog-date">{blog.date}</span>
                    </div>

                    <div className="blog-detail-body">
                        <p>
                            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries.
                        </p>

                        <h3>What is Lorem Ipsum?</h3>
                        <p>
                            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.
                        </p>

                        <h3>Why do we use it?</h3>
                        <p>
                            It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here', making it look like readable English.
                            Many desktop publishing packages and web page editors now use Lorem Ipsum as their default model text, and a search for 'lorem ipsum' will uncover many web sites still in their infancy. Various versions have evolved over the years, sometimes by accident, sometimes on purpose (injected humour and the like).
                        </p>

                        <h3>Where does it come from?</h3>
                        <p>
                            Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old.
                            Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through the cites of the word in classical literature, discovered the undoubtable source.
                            On the other hand, we denounce with righteous indignation and dislike men who are so beguiled and demoralized by the charms of pleasure of the moment, so blinded by desire, that they cannot foresee the pain and trouble that are bound to ensue; and equal blame belongs to those who fail in their duty through weakness of will, which is the same as saying through shrinking from toil and pain. These cases are perfectly simple and easy to distinguish.
                        </p>
                    </div>
                </div>

                <img src={featurerightbottom} alt="Leaf" className="blog-featurerightbottom" />
                {/* </div> */}
            </div>
            <br />
            <Footer />
        </>
    );
};

export default BlogDetail;
