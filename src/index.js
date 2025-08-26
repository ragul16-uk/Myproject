import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import reportWebVitals from './reportWebVitals';
import Testing from './Session9/Testing';
import Counter from './Counter/Counter';import External from './Typesofcss/External';
import Material from './Materialui/Material';
import Practise2 from './Materialui/Practise2';
import Toggle from './Toggle/Toggle';
import Lifecycle from './Session7/Lifecycle.js/Lifecycle';
// import Login from './Login/Login';


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <Lifecycle/>

 </React.StrictMode>

);


// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
