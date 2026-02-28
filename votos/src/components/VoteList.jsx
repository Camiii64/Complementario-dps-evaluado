import React from "react";
import VoteOption from "./VoteOption";

function VoteList({ options, totalVotes, onVote, onReset }) {
  return (
    <div>
      {options.map((option, index) => (
        <VoteOption
          key={index}
          name={option.name}
          votes={option.votes}
          totalVotes={totalVotes}
          onVote={() => onVote(index)}
        />
      ))}

      <div style={{ marginTop: "15px" }}>
        <p>Total de personas que han votado: {totalVotes}</p>
        <button onClick={onReset} style={{ padding: "8px 16px" }}>
          Reiniciar votos
        </button>
      </div>
    </div>
  );
}

export default VoteList;