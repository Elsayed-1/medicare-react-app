import React from 'react'
import "../Aichat/Chatbot.css";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
function Chatmsg({deliverdata,istyping}) {
  return (
    <>
     {deliverdata.map((msg) => {
              return (
                <div
                  key={msg.id}
                  className={`onemsg ${msg.sender === "user" ? "user-msg" : "bot-msg"}`}
                >
                 {msg.sender === "bot" ? (
  <ReactMarkdown remarkPlugins={[remarkGfm]}>
    {msg.text || ""}
  </ReactMarkdown>
) : (
  msg.text
)}
                </div>
              );
            })}
            {istyping && (
              <div className="onemsg bot-msg typing">جاري الكتابة...</div>
            )}
    </>
      
    
  )
}

export default Chatmsg
