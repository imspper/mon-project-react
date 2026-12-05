import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

function ArticleDetail() {
    const [articleTitle, setArticleTitle] = useState('');
    const { id } = useParams();
    const navigate = useNavigate();

    useEffect(() => {
        setTimeout(() => {
            if (id === '1') {
                setArticleTitle("Titre du premier article");
            } else if (id === '2') {
                setArticleTitle("Titre du deuxième article");
            } else {
                setArticleTitle("Article manquant...");
            }
        }, 500);
    }, [id]);

    const handleDeleteEtRedirect = () => {
        console.log("Article supprimé !");
        navigate('/articles');
    };

    return (
        <div>
            <h2>Détail de l'article #{id}</h2>
            <h3>{articleTitle === '' ? 'Chargement du titre...' : articleTitle}</h3>
            <button onClick={handleDeleteEtRedirect}>Supprimer l'Article</button>
        </div>
    );
}

export default ArticleDetail;