// import React, { useEffect, useState } from "react";

// const BackgroundV2 = () => {
//   const [activeTab, setActiveTab] = useState("background");
//   const [color, setColor] = useState("black");

//   const handleSwitchTab = (tab) => {
//     if (typeof window !== "undefined") {
//       window.localStorage.setItem("tab-v2", tab);
//     }
//     setActiveTab(tab);
//   };

//   useEffect(() => {
//     const tabSaved =
//       typeof window !== "undefined"
//         ? window.localStorage.getItem("tab-v2")
//         : "background";

//     const colorSaved =
//       typeof window !== "undefined"
//         ? window.localStorage.getItem("color-v2")
//         : "black";

//     if (tabSaved) {
//       setActiveTab(tabSaved);
//     }

//     if (colorSaved) {
//       setColor(colorSaved);
//     }
//   }, []);

//   return (
//     <div
//       style={{
//         color: activeTab === "text" ? color : "initial",
//         backgroundColor: activeTab === "background" ? color : "initial",
//       }}
//     >
//       <h1>Color Changer</h1>

//       <div>
//         <button onClick={() => handleSwitchTab("background")}>
//           Background
//         </button>
//         <button
//           style={{
//             backgroundColor: activeTab === "text" ? "yellow" : "initial",
//           }}
//           onClick={() => handleSwitchTab("text")}
//         >
//           Text
//         </button>
//         <button>Border</button>

//         <input
//           type="color"
//           name=""
//           id=""
//           onChange={(e) => {
//             setColor(e.target.value);
//             window.localStorage.setItem("color-v2", e.target.value);
//           }}
//         />
//       </div>
//     </div>
//   );
// };

// export default BackgroundV2;
