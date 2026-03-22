import { useParams, Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import axios from 'axios';
import './PaginaDetalhes.css'; 

export default function PaginaDetalhes() {
  const { id } = useParams(); // pega o id da URL
  const [character, setCharacter] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCharacter = async () => {
        
      try {
        const response = await axios.get(
          `https://rickandmortyapi.com/api/character/${id}`);
        setCharacter(response.data);
      } catch (error) {
        console.error("Erro ao buscar personagem:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCharacter();
  }, [id]);

  if (loading) {
    return <p>Carregando...</p>;
  }

  if (!character) {
    return <p>Personagem não encontrado.</p>;
  }

  return (
    <div className="detalhes-container">
      <link to="/" className="voltar-btn">← Voltar</link>

      <h1 className="character-name">{character.name}</h1>

      <div className="character-details">
        <img className="character-image" src={character.image} alt={character.name} />
        <div className="info">
          <p><strong>Status:</strong> {character.status}</p>
          <p><strong>Espécie:</strong> {character.species}</p>
          <p><strong>Gênero:</strong> {character.gender}</p>
          <p><strong>Origem:</strong> {character.origin.name}</p>
          <p><strong>Localização:</strong> {character.location.name}</p>
        </div>
      </div>
    </div>
  );
}