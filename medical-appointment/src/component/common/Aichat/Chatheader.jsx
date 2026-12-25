import React from "react";
import "../Aichat/Chatbot.css";
function Chatheader({ onclose }) {
  return (
    <div className="headchat">
      <p className="headertext"> sek.assistant</p>
      <p
        onClick={onclose}
        className="closeicon"
      >
        X
      </p>
    </div>
  );
}

export default Chatheader;
