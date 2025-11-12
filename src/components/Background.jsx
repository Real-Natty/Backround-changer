import { useEffect, useState } from "react";
import "../index.css";

const Background = () => {
  // const [x, setX] = useState("#fff");
  const [bgColor, setBgColor] = useState("#fff");
  const [textColor, setTextColor] = useState("#000");
  const [borderColor, setBorderColor] = useState("#25d");
  const [active, setActive] = useState("background");

  const handleTabClick = (type) => {
    setActive(type);
    window.localStorage.setItem("tab", type);
    // window.localStorage.setItem("colorType", type);

    if (type === "background") setBgColor("lightblue");
    if (type === "text") setTextColor("red");
    if (type === "border") setBorderColor("black");
    if (type === "inputs") setBorderColor("orange");
  };

  useEffect(() => {
    const item = window.localStorage.getItem("tab");
    setActive(item);
    // const savedColor = window.localStorage.getItem("colorType");
    // setActive(savedColor);
  }, []);

  const handleColorChange = (e) => {
    const color = e.target.value;
    if (active === "background") setBgColor(color);
    if (active === "text") setTextColor(color);
    if (active === "border") setBorderColor(color);
    if (active === "inputs") setBorderColor(color);
  };

  return (
    <>
      <div
        className="body"
        style={{ background: bgColor, border: `5px solid ${borderColor}` }}
      >
        <div className="header">
          <h1 style={{ color: borderColor }}>Color Changer</h1>
        </div>
        <div
          className="article"
          style={{
            color: textColor,
          }}
        >
          <p>
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Non
            cupiditate distinctio ut aspernatur eligendi maiores, animi odio
            quae deserunt consequatur mollitia minus delectus accusamus, magnam
            beatae esse vero placeat? Architecto perspiciatis qui recusandae,
            cupiditate quos nisi assumenda esse expedita rerum praesentium
            laboriosam placeat error ullam dolore dolor doloribus natus eos!
          </p>
        </div>
        <div className="color-section">
          <div className="colors">
            <div className="tabs ">
              <div
                onClick={() => handleTabClick("background")}
                className={active === "background" ? "active" : ""}
              >
                <p>Background Color</p>
              </div>
              <div
                onClick={() => handleTabClick("text")}
                className={active === "text" ? "active" : ""}
              >
                <p>Text Color</p>
              </div>
              <div
                onClick={() => handleTabClick("border")}
                className={active === "border" ? "active" : ""}
              >
                <p>Border color</p>
              </div>
            </div>
            <div className="input" onClick={() => handleTabClick("inputs")}>
              <input type="color" name="" id="" onChange={handleColorChange} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Background;
