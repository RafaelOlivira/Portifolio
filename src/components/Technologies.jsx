import { technologyCategories } from '../data/portfolio.js';

export default function Technologies() {
  return (
    <div className="technology-list">
      {technologyCategories.map((category) => (
        <div className="technology-group" key={category.id}>
          <h3 id={`technology-${category.id}`}>{category.name}</h3>
          <ul aria-labelledby={`technology-${category.id}`}>
            {category.technologies.map((technology) => (
              <li key={technology}>{technology}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}