import "./HadithCard.css";
import nextBtn from "../assets/next.png";
import prevBtn from "../assets/prev.png";
import hadiths from "../data/duas";
import { useState } from "react";

export default function HadithCard() {
  const [index, setIndex] = useState(0);

  /* Next button */

  const nextHadith = () => {
    setIndex((prev) => (prev + 1) % hadiths.length);
  };

  /* Previous button */

  const prevHadith = () => {
    setIndex((prev) => (prev - 1 + hadiths.length) % hadiths.length);
  };

  /* Current Hadith */

  const hadith = hadiths[index];

  return (
    <div className="card-container">
      <div className="hadith-card">
        <h2 className="title">{hadith.title}</h2>

        <p className="arabic">{hadith.arabic}</p>

        <p className="pronounce">
          <span className="label">উচ্চারণ: </span> {hadith.banglaPronounce}
        </p>

        <p className="meaning">
          <span className="label">অর্থ:</span> {hadith.banglaMeaning}
        </p>

        <p className="reference">📖 {hadith.reference}</p>
      </div>
      <div className="buttons">
        <button onClick={prevHadith} className="img-btn">
          <img src={prevBtn} alt="Previous" className="flip-left" />
        </button>

        <button onClick={nextHadith} className="img-btn">
          <img src={nextBtn} alt="Next" />
        </button>
      </div>
    </div>
  );
}
