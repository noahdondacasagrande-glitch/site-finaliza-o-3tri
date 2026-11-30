import imagemP1 from "../assets/images/imagemP1.jpg";
import imagemP2 from "../assets/images/imagemP2.jpg";
import imagemP3 from "../assets/images/imagemP3.jpg";

const imagens = [
    { src: imagemP2, nome: "ECU – carcaça aberta" },
    { src: imagemP1, nome: "ECU – vista lateral" },
    { src: imagemP3, nome: "ECU – conector" },
];

// 4 fileiras x 3 cards (as 3 imagens se repetem)
const fileiras = [1, 2, 3, 4].map((n) =>
    imagens.map((img, i) => ({ ...img, id: `${n}-${i}` }))
);

// CSS do componente (o resto do estilo continua no seu CSS global)
const estilos = `
.envelopar-card { overflow: hidden; }
.envelopar-card img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center 30%;
    display: block;
    border-radius: 5px;
}
.card-nome { padding-top: 12px; font-size: 22px; color: #fff; }
.botao-card-falso button { margin-top: 24px; cursor: pointer; }
@media (max-width: 1600px) {
    .produtos-cards .faixa1-produtos,
    .produtos-cards .faixa2-produtos,
    .produtos-cards .faixa3-produtos,
    .produtos-cards .faixa4-produtos { flex-wrap: wrap; }
}
`;

function Produtos() {
    return (
        <div className="corpo-produtos">
            <style>{estilos}</style>

            <div className="header-produtos">
                <div className="header">
                    <a href="/" className="logo">
                       
                        <p>AUTOCENTER PRIME</p>
                    </a>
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
                </div>
            </div>

            <div className="produtos-conteudo">
                <div className="produtos-cards">
                    {fileiras.map((fileira, idx) => (
                        <div key={idx} className={`faixa${idx + 1}-produtos`}>
                            {fileira.map((item) => (
                                <div key={item.id} className="card_objeto3D">
                                    <div className="envelopar-card">
                                        <img src={item.src} alt={item.nome} />
                                    </div>
                                    <div className="falsa-descricao">
                                        <p className="card-nome">{item.nome}</p>
                                        <div className="botao-card-falso">
                                            <button type="button">Ver detalhes</button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ))}
                </div>
            </div>

            <div className="footer-produtos">
                <a href="/" className="produtos-para-solucoes">Início</a>
                <a href="/sobre" className="produtos-para-sobre">Sobre</a>
            </div>
        </div>
    );
}

export default Produtos;
