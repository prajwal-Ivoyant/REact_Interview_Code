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

const Accordian = () => {
  const [index, setIndex] = useState(false);
  const handleOpen = (i) => {
    setIndex((prev) => (prev === i ? null : i));
  };

  return (
    <>
    <Navbar />
      {data.map((item, i) => (
        <div
          key={i}
          style={{
            border: "1px solid black",
            padding: "10px",
            margin: "1px 0",
            borderRadius: "8px",
          }}
        >
          <h1 onClick={() => handleOpen(i)}>{item.title}</h1>
          {index === i && <p>{item.content}</p>}
        </div>
      ))}
    </>
  );
};

export default Accordian;
