
import { Link } from "react-router-dom";
import logo from "../assets/images/logo.png";

const Header = () => {
    return (
        <header className="header">
            <Link to="/produtos" className="logo">
                <img src={logo} alt="Logo SHARK3D" />
                <p>AUTOCENTER PRIME</p>
            </Link>
        </header>
    );
};

export default Header;
