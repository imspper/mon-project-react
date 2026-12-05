import { Link } from "react-router-dom";

function Articles() {
    return (
        <div>
            <h2>Liste des articles</h2>
            <h3>L'article 1</h3>
            <Link to="/articles/1">Afficher les détails</Link>
            <h3>L'article 2</h3>
            <Link to="/articles/2">Afficher les détails</Link>
            <h3>L'article 3</h3>
            <Link to="/articles/3">Afficher les détails</Link>
        </div>
    );
}

export default Articles;