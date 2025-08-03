import './App.css';
import Header from './MyComponents/Header';
import Todos from './MyComponents/Todos';
import Footer from './MyComponents/Footer';
import React,{ useState, useEffect } from 'react';
import AddTodo from './MyComponents/AddTodo';
import About from './MyComponents/About';

import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link
} from "react-router-dom";

function App() {
  let initTodo;
  if(localStorage.getItem("todos") === null){
    initTodo = [];
  }else{
    initTodo = JSON.parse(localStorage.getItem("todos"))
  }

  const updateTodo = (updatedTodo, updatedTitle, updatedDesc) => {
  setTodos((prevTodos) =>
    prevTodos.map((todos) =>
      todos.sno === updatedTodo
        ? { ...todos, title: updatedTitle, desc: updatedDesc }
        : todos
    )
  );
  localStorage.setItem("todos", JSON.stringify(todos));
};

  const onDelete = (todo)=>{
    setTodos(todos.filter((e)=>{
      return e!== todo;
    }));
    localStorage.setItem("todos", JSON.stringify(todos));
  }

  const addTodo = (title,desc)=>{
    console.log(todos.length);
    let sno= todos.length > 0 ? todos[todos.length-1].sno + 1 : 1;
    const myTodo ={
      sno: sno,
      title : title,
      desc : desc,
    };
    setTodos([...todos, myTodo]);    
  }

  const[todos, setTodos] = useState(initTodo);
  useEffect(()=>{
    localStorage.setItem("todos", JSON.stringify(todos));
  },[todos])

  return (
    <>
    <Router>
   <Header title="Doozie" searchBar={false}/>
          <Routes>
      <Route path="/" element={
  <div className="container my-4">
    <div className="row">
      <div className="col-md-5">
        <AddTodo addTodo={addTodo} />
      </div>
      <div className="col-md-7">
        <Todos todos={todos} onDelete={onDelete} onUpdate={updateTodo} />
      </div>
    </div>
  </div>
} />


  <Route path="/about" element={<About />} />
</Routes>
       
   <Footer/></Router>
    </>
  );
}

export default App;
