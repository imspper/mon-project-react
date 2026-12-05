import { useNavigate } from "react-router-dom";
function About() {
    const navigate = useNavigate();

    const allerAHome = () => {
        navigate("/");
    }

    return (
        <div>
            <h1>Page À Propos</h1>
            <p>Bienvenue sur la page À Propos</p>
            <button onClick={allerAHome}>Retour à l'accueil</button>
        </div>
    );
}

export default About;