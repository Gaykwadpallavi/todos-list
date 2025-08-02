import React, { useState } from 'react';
import { motion } from 'framer-motion';

const AddTodo = (props) => {
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');

  const submit = (e) => {
    e.preventDefault();
    if (!title || !desc) {
      alert('Title or description cannot be blank');
    } else {
      props.addTodo(title, desc);
      setTitle('');
      setDesc('');
    }
  };

  return (
    <motion.div
      className="card shadow-lg p-4"
      style={{ borderRadius: '1rem' }}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <h4 className="mb-4 text-primary fw-bold">📝 Add a New Todo</h4>
      <form onSubmit={submit}>
        <div className="mb-3">
          <label htmlFor="title" className="form-label fw-semibold">
            Todo Title
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="form-control form-control-lg rounded-3"
            id="title"
            placeholder="e.g. Buy groceries"
          />
        </div>
        <div className="mb-3">
          <label htmlFor="desc" className="form-label fw-semibold">
            Todo Description
          </label>
          <input
            type="text"
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            className="form-control form-control-lg rounded-3"
            id="desc"
            placeholder="e.g. Milk, Bread, Eggs"
          />
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          type="submit"
          className="btn btn-success w-100 fw-bold"
          style={{ borderRadius: '8px' }}
        >
          ➕ Add Todo
        </motion.button>
      </form>
    </motion.div>
  );
};

export default AddTodo;
