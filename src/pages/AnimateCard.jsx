// import React from "react";
// import "./animate.css";

// const AnimateCard = () => {
//   return (
//     <div className="flex items-center justify-center h-screen bg-black text-white">
//       <div className="card size-52 bg-slate-400 flex items-center justify-center">
//         <div className="card-content">Animate Card</div>
//       </div>
//     </div>
//   );
// };

// export default AnimateCard;

"use client";

import React from "react";
import { motion } from "framer-motion";

const AnimateCard = () => {
  return (
    <div className="flex items-center justify-center h-screen bg-black">
      {/* Card Container */}
      <div className="relative w-52 h-52 rounded-xl overflow-hidden">
        {/* Rotating Conic Gradient (like ::before) */}
        <motion.div
          className="absolute -inset-[50%] rounded-xl z-0"
          style={{
            background:
              "conic-gradient(from 0deg at 50% 50%, #ff006e 0deg, #f9c80e 72deg, #3a86ff 144deg, #00b4d8 216deg, #06d6a0 288deg, #ff006e 360deg)",
          }}
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 5, ease: "linear" }}
        />

        {/* Inner Dark Card (like ::after) */}
        <div
          className="absolute z-10 flex items-center justify-center"
          style={{
            inset: "2px",
            borderRadius: "11px",
            backgroundColor: "#0a0b0b",
          }}
        >
          {/* Card Content */}
          <div className="text-white font-semibold text-sm text-center z-20">
            Animate Card
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnimateCard;
