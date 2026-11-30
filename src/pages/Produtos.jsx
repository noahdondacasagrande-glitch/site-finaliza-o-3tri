
import React from "react";
import { Link } from "react-router-dom";

import imagemP1 from "../assets/images/imagemP1.jpg";
import imagemP2 from "../assets/images/imagemP2.jpg";
import imagemP3 from "../assets/images/imagemP3.jpg";

import carrinho from "../assets/images/carrinho.png";
import detalhes from "../assets/images/detalhes.png";
import login from "../assets/images/login.png";

const imagens = [
    { src: imagemP2, nome: "ECU – carcaça aberta" },
    { src: imagemP1, nome: "ECU – vista lateral" },
    { src: imagemP3, nome: "ECU – conector" },
];

// 4 fileiras com 3 cards cada
const fileiras = [1, 2, 3, 4].map((n) =>
    imagens.map((img, i) => ({
        ...img,
        id: `${n}-${i}`,
    }))
);

const estilos = `
.envelopar-card {
    overflow: hidden;
    width: 100%;
    height: 250px;
}

.envelopar-card img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center 30%;
    display: block;
    border-radius: 5px;
}

.card-nome {
    padding-top: 12px;
    font-size: 22px;
    color: #fff;
}

.botao-card-falso button {
    margin-top: 24px;
    cursor: pointer;
}

@media (max-width: 1600px) {
    .produtos-cards .faixa1-produtos,
    .produtos-cards .faixa2-produtos,
    .produtos-cards .faixa3-produtos,
    .produtos-cards .faixa4-produtos {
        flex-wrap: wrap;
    }
}

@media (max-width: 768px) {
    .envelopar-card {
        height: 200px;
    }

    .card-nome {
        font-size: 18px;
    }
}
`;

function Produtos() {
    return (
        <div className="corpo-produtos">

            <style>{estilos}</style>

            {/* CABEÇALHO */}
            <div className="header-produtos">
                <div className="header">

                    <Link to="/" className="logo">
                        <p>AUTOCENTER PRIME</p>
                    </Link>

                    <div className="separador-header-direita">

                        <div className="pesquisa">
                            <label htmlFor="dados_pesquisa"></label>

                            <input
                                id="dados_pesquisa"
                                type="text"
                                className="dados_pesquisa_com_icone"
                                placeholder="Pesquisar"
                            />
                        </div>

                        <Link to="/carrinho" aria-label="Carrinho">
                            <img src={carrinho} alt="Carrinho" />
                        </Link>

                        <Link
                            to="/fale_conosco"
                            className="FAQ"
                            aria-label="Detalhes"
                        >
                            <img src={detalhes} alt="Detalhes" />
                        </Link>

                        <Link
                            to="/area_cliente"
                            className="login"
                            aria-label="Login"
                        >
                            <img src={login} alt="Login" />
                        </Link>

                    </div>
                </div>
            </div>

            {/* CONTEÚDO DOS PRODUTOS */}
            <div className="produtos-conteudo">

                <div className="produtos-cards">

                    {fileiras.map((fileira, idx) => (
                        <div
                            key={idx}
                            className={`faixa${idx + 1}-produtos`}
                        >

                            {fileira.map((item) => (
                                <div
                                    key={item.id}
                                    className="card_objeto3D"
                                >

                                    <div className="envelopar-card">
                                        <img
                                            src={item.src}
                                            alt={item.nome}
                                        />
                                    </div>

                                    <div className="falsa-descricao">

                                        <p className="card-nome">
                                            {item.nome}
                                        </p>

                                        <div className="botao-card-falso">
                                            <button type="button">
                                                Ver detalhes
                                            </button>
                                        </div>

                                    </div>
                                </div>
                            ))}

                        </div>
                    ))}

                </div>
            </div>

            {/* RODAPÉ */}
            <div className="footer-produtos">

                <Link
                    to="/"
                    className="produtos-para-solucoes"
                >
                    Início
                </Link>

                <Link
                    to="/sobre"
                    className="produtos-para-sobre"
                >
                    Sobre
                </Link>

            </div>

        </div>
    );
}

export default Produtos;
