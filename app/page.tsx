import React from "react";
import * as motion from "motion/react-client";
import { easeInOut } from "motion";
const projects: {
  title: string;
  color: string;
}[] = [
  {
    title: "New York",

    color: "#F06318",
  },

  {
    title: "San Francisco",

    color: "#DCF018",
  },

  {
    title: "San Antonio",

    color: "#18F0E8",
  },

  {
    title: "Nashville",

    color: "#8C0CF0",
  },

  {
    title: "Houston",

    color: "#F0183C",
  },

  {
    title: "New Orleans",

    color: "#F0BA18",
  },

  {
    title: "Oklahoma City",

    color: "#0C34F0",
  },

  {
    title: "Detroit",

    color: "#0CBCF0",
  },

  {
    title: "Indianapolis",

    color: "#91F018",
  },
];

function HomePage() {
  return (
    <div className="flex items-center h-screen">
      <div className="relative w-full">
        {projects.map((item, index) => (
          <motion.div
            initial={{
              backgroundColor: "#fff",
              y: 0,
            }}
            whileHover={{
              backgroundColor: `${item.color}`,
              y: -15,
            }}
            key={index}
            className="border-t-1 cursor-pointer relative -mb-4 bg-white"
          >
            <p className="m-0 text-5xl pl-5 uppercase">{item.title}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default HomePage;
