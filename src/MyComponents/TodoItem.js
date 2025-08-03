import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, PencilLine, Save, X } from 'lucide-react';
import '../ModernModal.css'; // We'll define modern styles separately

const Todo = ({ todo, onDelete, onUpdate }) => {
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [updatedTitle, setUpdatedTitle] = useState(todo.title);
  const [updatedDesc, setUpdatedDesc] = useState(todo.desc);

  const handleUpdate = () => {
    onUpdate(todo.sno, updatedTitle, updatedDesc);
    setIsEditing(false);
    setShowModal(false);
  };

  const openModal = (editable = false) => {
    setShowModal(true);
    setIsEditing(editable);
  };

  return (
    <>
      {/* Card */}
      <motion.div
        className="card shadow-sm border-0 rounded-4 h-100"
        whileHover={{ scale: 1.02 }}
        transition={{ type: "spring", stiffness: 300 }}
        onClick={() => openModal(false)}
        style={{ cursor: 'pointer' }}
      >
        <div className="card-body d-flex flex-column justify-content-between">
          <div>
            <h5 className="card-title text-primary fw-bold">{todo.title}</h5>
            <p className="card-text text-muted">{todo.desc}</p>
          </div>
          <div className="d-flex justify-content-end gap-2">
            <button
              className="btn btn-outline-primary btn-sm d-flex align-items-center gap-1"
              onClick={(e) => {
                e.stopPropagation();
                openModal(true);
              }}
            >
              <PencilLine size={16} /> Edit
            </button>
            <button
              className="btn btn-outline-danger btn-sm d-flex align-items-center gap-1"
              onClick={(e) => {
                e.stopPropagation();
                onDelete(todo);
              }}
            >
              <Trash2 size={16} /> Delete
            </button>
          </div>
        </div>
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
                <h5>{isEditing ? 'Edit Todo' : 'View Todo'}</h5>
                <button className="btn btn-sm btn-light" onClick={() => setShowModal(false)}>
                  <X />
                </button>
              </div>

              <div className="modal-body">
                <input
                  type="text"
                  className="form-control mb-3"
                  value={updatedTitle}
                  disabled={!isEditing}
                  onChange={(e) => setUpdatedTitle(e.target.value)}
                />
                <textarea
                  className="form-control"
                  rows={4}
                  value={updatedDesc}
                  disabled={!isEditing}
                  onChange={(e) => setUpdatedDesc(e.target.value)}
                />
              </div>

              <div className="modal-footer d-flex justify-content-end gap-2 mt-3">
                {!isEditing ? (
                  <button className="btn btn-primary" onClick={() => setIsEditing(true)}>
                    <PencilLine size={16} /> Edit
                  </button>
                ) : (
                  <button className="btn btn-success" onClick={handleUpdate}>
                    <Save size={16} /> Update
                  </button>
                )}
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

export default Todo;
