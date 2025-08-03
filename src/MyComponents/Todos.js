import React from 'react';
import TodoItem from './TodoItem';
import { motion } from 'framer-motion';

const Todos = (props) => {
  return (
    <div className="container my-3">
      <h3 className="text-center mb-4">📋 Your Todos</h3>

      {props.todos.length === 0 ? (
        <p className="text-muted text-center">No Todos to display 💤</p>
      ) : (
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
          {props.todos.map((todo) => (
            <motion.div
              key={todo.sno}
              className="col"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <TodoItem todo={todo} onDelete={props.onDelete} onUpdate={props.onUpdate} />
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Todos;
