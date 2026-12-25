import React, { useEffect, useRef, useState } from "react";
import "../Aichat/Chatbot.css";
import Chatheader from "./Chatheader";
import Chatmsg from "./Chatmsg";
import Chatinput from "./Chatinput";
// import { sendMessageToServer } from "./ChatApi";
import { Gemini } from "./Gemini";

function Chatbot() {
  const [isopen, setIsopen] = useState(false);
  const [inputtext, setInputtext] = useState("");
  const [deliverdata, setDeliverdata] = useState([
    { id: 1, text: "أهلاً بك في sek ai", sender: "bot" },
  ]);
  const [istyping, setIstyping] = useState(false);


const [previousInteractionId, setPreviousInteractionId] = useState(null);

  const chatref = useRef(null);

  useEffect(() => {
    if (chatref.current) {
      chatref.current.scrollTop = chatref.current.scrollHeight;
    }
  }, [deliverdata,istyping]);



  function closeclick() {
    setIsopen((prev) => !prev);
  }

 
async function handelsend() {
  const trimmed = inputtext.trim();
  if (!trimmed) return;

  const newdata = {
    id: Date.now(),
    text: trimmed,
    sender: "user",
  };

  setDeliverdata((prev) => [...prev, newdata]);
  setInputtext("");
  setIstyping(true);

  // ID for the bot message that will receive all chunks
  const botMessageId = Date.now() + 1;

  // Check if the bot message was created
  let botMessageCreated = false;

  try {
    const result = await Gemini(
      trimmed,
      previousInteractionId,
      (chunk) => {

        // First chunk: create the bot message
        if (!botMessageCreated) {
          botMessageCreated = true;

          setIstyping(false);

          setDeliverdata((prev) => [
            ...prev,
            {
              id: botMessageId,
              text: chunk,
              sender: "bot",
            },
          ]);

        } else {

          // Next chunks: update the same message
          setDeliverdata((prev) =>
            prev.map((msg) =>
              msg.id === botMessageId
                ? { ...msg, text: msg.text + chunk }
                : msg
            )
          );

        }
      }
    );

    // Save the ID for the next conversation turn
    setPreviousInteractionId(result.interactionId);

  } catch (error) {
    console.error("Gemini Error:", error);

    const errorMessage = {
      id: Date.now() + 2,
      text: "حدثت مشكلة أثناء الاتصال، حاول مرة أخرى.",
      sender: "bot",
    };

    setDeliverdata((prev) => [...prev, errorMessage]);

  } finally {
    setIstyping(false);
  }
}


  function handelkeydown(eve) {
    if (eve.key === "Enter") {
      console.log(eve.key);
      handelsend();
    }
  }


  //fun api 


  return (
    <div>
    
      {isopen && (
        <div className="chatpaper">
          <Chatheader onclose={closeclick} />
          <hr />
          <div className="chatbody" ref={chatref}>
            {" "}
           <Chatmsg deliverdata={deliverdata} istyping={istyping} />
          </div>
          <div className="sendsec">
           <Chatinput inputtext={inputtext} setInputtext={setInputtext} handelkeydown={handelkeydown} handelsend={handelsend} />
          </div>
        </div>
      )}

      <div className="chatbot">
        <span
          onClick={() => {
            closeclick();
          }}
          className="name_caht"
        >
          sek
        </span>
      </div>
    </div>
  );
}

export default Chatbot;
