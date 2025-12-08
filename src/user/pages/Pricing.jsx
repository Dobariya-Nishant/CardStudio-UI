import React from "react";
import Footer from "../components/Footer";
import gifttreerightbottom from "../../assets/gifttreerightbottom.png"
import PricingPlans from "../components/PricingPlans";

const Pricing = () => {
    return (
        <>

            <div className="container">
                <div className="buygift-header">
                    <h1>PRICING</h1>
                    <p>Home &gt; Pricing</p>
                </div>
                <img src={gifttreerightbottom} alt="Leaf" className="gifttreerightbottom" />
            </div>
            <PricingPlans />
            <Footer />
        </>
    );
};

export default Pricing;
