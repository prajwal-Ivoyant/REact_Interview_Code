import "./progress.css";
import Navbar from "./Navbar";

const progressData = [
  {
    progress: 100,
    label: "Loading",
    color: "green"
  },
  {
    progress: 58,
    label: "Progress",
color : 'blue'
  },
  {
    progress: 34,
    label: "Health",
   color : "red"
  },
];

export default function Progress() {
  return (
    <div>
         <Navbar />
      <h2>Progress Bars</h2>

      {progressData.map((item, index) => (
        <div key={index} className="progress-container">
          <p>{item.label}</p>

          <div className="progress-outer">
            <div
              className="progress-inner"
              style={{ width: `${item.progress}%`, backgroundColor : `${item.color}` }}
            >
              {item.progress}%
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
