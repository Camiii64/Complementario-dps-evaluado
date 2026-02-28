import React from "react";

function VoteOption({ name, votes, totalVotes, onVote }) {
  const percentage = totalVotes > 0 ? ((votes / totalVotes) * 100).toFixed(2) : 0;

  return (
    <div style={{ margin: "10px 0", padding: "10px", border: "1px solid #ccc" }}>
      <span>
        {name}: {votes} votos ({percentage} %)
      </span>
      <button onClick={onVote} style={{ marginLeft: "10px" }}>
        Votar
      </button>
    </div>
  );
}

export default VoteOption;