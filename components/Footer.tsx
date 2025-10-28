import React from "react";

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white text-center p-4 mt-10">
      © {new Date().getFullYear()} Krishnapriya. All rights reserved.
    </footer>
  );
};

export default Footer;
