import React from "react";

type MatrixProps = {
  buttonColors: Record<string, string>;
  onButtonClick: (id: string) => void;
};

const Matrix: React.FC<MatrixProps> = ({ buttonColors, onButtonClick }) => {
  return (
    <div className="led">
      <table className="led-table">
        <tbody>
          {[...Array(8)].map((_, rowIndex) => (
            <tr key={rowIndex}>
              {[...Array(8)].map((_, colIndex) => {
                const id = `LED${rowIndex * 8 + colIndex + 1}`;
                return (
                  <td key={id}>
                    <button
                      id={id}
                      className="matric-button"
                      onClick={() => onButtonClick(id)}
                      style={{ backgroundColor: buttonColors[id] || "" }}
                    ></button>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Matrix;
