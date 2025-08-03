import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, PencilLine, Save, X } from 'lucide-react';
import '../ModernModal.css';

const AddTodo = (props) => {
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [showModal, setShowModal] = useState(false);

  const openModal = (editable = false) => {
    setShowModal(true);
  };

  const submit = (e) => {
    e.preventDefault();
    if (!title || !desc) {
      openModal(false)
    } else {
      props.addTodo(title, desc);
      setTitle('');
      setDesc('');
    }
  };

  return (
    <>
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

    {/* Modern Modal */}
      <AnimatePresence>
       {showModal && (
          <motion.div
            className="custom-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowModal(false)}
          >
            <motion.div
              className="custom-modal-content"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", stiffness: 200 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="modal-header d-flex justify-content-between align-items-center">
                <h5>Oop's Something Went wrong.</h5>
                <button className="btn btn-sm btn-light" onClick={() => setShowModal(false)}>
                  <X />
                </button>
              </div>

              <div className="modal-body">
                <p>Title or description cannot be blank.</p>
              </div>

              <div className="modal-footer d-flex justify-content-end gap-2 mt-3">
                <button className="btn btn-secondary" onClick={() => setShowModal(false)}>
                  Close
                </button>

              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

</>
  );
};

export default AddTodo;
