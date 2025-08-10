import React from 'react';
import './ExamplesList.css';

interface ExamplesListProps {
  onExampleClick: (example: string) => void;
}

const ExamplesList: React.FC<ExamplesListProps> = ({ onExampleClick }) => {
  const examples = [
    "Explain how neural networks work.",
    "Explain how The Matrix works.",
    "Explain how spaghettification works."
  ];

  return (
    <div className="examples-section">
      <p className="examples-title">Examples:</p>
      <ul className="examples-list">
        {examples.map((example, index) => (
          <li
            key={index}
            className="example-item"
            onClick={() => onExampleClick(example)}
          >
            {example}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ExamplesList; 