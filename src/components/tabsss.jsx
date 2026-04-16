import { useState } from "react";
import Navbar from "./Navbar";

const data = [
  {
    title: "Ipl teams",
    content:
      "Chennai Super Kings , Delhi Capitals,Gujarat Titans,Kolkata Knight Riders,Lucknow Super Giants,Mumbai Indians,Punjab Kings,Rajasthan Royals,Royal Challengers Bengaluru,Sunrisers Hyderabad ",
  },
  {
    title: "Hello world",
    content:
      "1Hello, World! is famous because it is the simplest, most universal test to verify that a programming environment is installed, configured, and running correctly.",
  },
];

export default function Tabsss() {
  const [content, setContent] = useState("");

  const handleContent = (text) => {
    setContent(text);
  };
  return (
    <>
     <Navbar />
      <div
        style={{
          display: "flex",
          alignItems: "flex-start",
        }}
      >
        {data.map((item, i) => (
          <button key={i} onClick={() => handleContent(item.content)}>
            {item.title}
          </button>
        ))}
      </div>
      <div>{content ? content : "empty"}</div>
    </>
  );
}
