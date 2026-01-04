import React from "react";
import Navbar from "./Navbar";
import Jumbotron from "./Jumbotron";
import Card from "./Card";
import Footer from "./Footer";

const Home = () => {

    const cards = [
        {
            title: "Card One",
            text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
            image: "https://media.istockphoto.com/id/525352138/es/foto/calle-con-bandera-cubana-en-la-habana.jpg?s=612x612&w=0&k=20&c=j0utBU2tQdKy-17RNJpO323rA_KFpJjMDp-wx4a3SEs="
        },
        {
            title: "Card Two",
            text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
            image: "https://e01-elmundo.uecdn.es/assets/multimedia/imagenes/2021/09/30/16329650092605.jpg"
        },
        {
            title: "Card Three",
            text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
            image: "https://media.istockphoto.com/id/479653048/es/foto/old-american-coche-en-la-calle-al-atardecer-de-la-habana-cuba.jpg?s=612x612&w=0&k=20&c=tVPr1O2nG2gHC6GbzgjkDDftjntZctZTrRh0x0Hz-J8="
        },
        {
            title: "Card Four",
            text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
            image: "https://cdn-3.expansion.mx/dims4/default/58aa415/2147483647/strip/true/crop/1798x1200+0+0/resize/1600x1068!/quality/90/?url=https%3A%2F%2Fcdn-3.expansion.mx%2Fd6%2F3c%2Fc92e95614ceab02c6fd8ed9ac667%2Fobr560-arquitectura.Arq.Cuba05.jpg"
        }
    ];

    return (
        <>
            <Navbar />

            <div className="container mt-4">
                <Jumbotron />

                <div className="row">
                    {cards.map((card, index) => (
                        <Card
                            key={index}
                            title={card.title}
                            text={card.text}
                            image={card.image}
                        />
                    ))}
                </div>
            </div>
			<Footer />
        </>
    );
};

export default Home;
