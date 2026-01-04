import React from "react";

const Jumbotron = () => {
    return (
        <div className="p-5 mb-4 bg-light rounded-3">
            <div className="container py-5">
                <h1 className="display-5 fw-bold">A Warm Welcome!</h1>
                <p className="fs-4">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                </p>
                <a className="btn btn-primary btn-lg" href="#">
                    Call to action!
                </a>
            </div>
        </div>
    );
};

export default Jumbotron;
