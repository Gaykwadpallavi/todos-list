import React from 'react';
import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <motion.footer
      className="bg-dark text-light py-3 mt-auto"
      style={{
        width: "100%",
        backdropFilter: "blur(10px)",
        boxShadow: "0px -1px 5px rgba(0,0,0,0.3)",
        borderTop: "1px solid rgba(255,255,255,0.1)",
      }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <p className="text-center mb-0 fw-light" style={{ fontSize: "0.9rem" }}>
        &copy; 2025 MyTodos.List.com — All rights reserved
      </p>
    </motion.footer>
  );
};

export default Footer;
