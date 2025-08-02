import React from 'react';
import { motion } from 'framer-motion';
import { Trash2 } from 'lucide-react'; // lightweight modern icon

const Todo = ({ todo, onDelete }) => {
  return (
    <motion.div
      className="card shadow-sm border-0 rounded-4 h-100"
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      <div className="card-body d-flex flex-column justify-content-between">
        <div>
          <h5 className="card-title text-primary fw-bold">{todo.title}</h5>
          <p className="card-text text-muted">{todo.desc}</p>
        </div>
        <div className="text-end">
          <button
            className="btn btn-outline-danger btn-sm d-flex align-items-center gap-1"
            onClick={() => onDelete(todo)}
          >
            <Trash2 size={16} /> Delete
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default Todo;
