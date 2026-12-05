import { Link } from "react-router-dom";

function NavBar() {
    return (
        <div>
            <Link to="/">Home</Link>
            <span> - </span>
            <Link to="/about">À Propos</Link>
            <span> - </span>
            <Link to="/articles">Articles</Link>
        </div>
    );
}

export default NavBar;