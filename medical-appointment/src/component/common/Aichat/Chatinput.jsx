import React from 'react'
import "../Aichat/Chatbot.css";
export default function Chatinput({inputtext,setInputtext,handelkeydown,handelsend}) {
  return (
    <div>
       <input
              value={inputtext}
              onChange={(eve) => {
                setInputtext(eve.target.value);
              }}
              onKeyDown={handelkeydown}
              type="text"
            />
            <button onClick={() => handelsend()}>send</button>
    </div>
  )
}
