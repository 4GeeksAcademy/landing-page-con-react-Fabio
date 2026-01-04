import React from "react";

const Footer = () => {
    return (
        <footer className="bg-dark text-light text-center py-4 mt-5">
            <div className="container">
                <small>
                    © {new Date().getFullYear()} Your Website. All Rights Reserved.
                </small>
            </div>
        </footer>
    );
};

export default Footer;
