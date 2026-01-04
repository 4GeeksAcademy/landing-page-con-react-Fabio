import React from "react";

const Card = ({ title, text, image }) => {
    return (
        <div className="col-md-3 mb-4">
            <div className="card h-100">
                <img src={image} className="card-img-top" alt={title} />
                <div className="card-body d-flex flex-column">
                    <h5 className="card-title text-center">{title}</h5>
                    <p className="card-text text-center">{text}</p>
                </div>
                <div className="card-footer bg-light text-center">
                    <a href="#" className="btn btn-primary">
                        Find Out More!
                    </a>
                </div>
            </div>
        </div>
    );
};

export default Card;
