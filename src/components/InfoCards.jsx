import "../styles/InfoCards.css";
import infoCards from "../data/infoCards";

export default function InfoCards() {
  return (
    <div className="info-cards-container">
      {infoCards.map((card) => (
        <div key={card.id} className="info-card">
          <img src={card.image} alt={card.title} className="info-card-image" />
          <div className="info-card-text">
            <h3>{card.title}</h3>
            <p>{card.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
