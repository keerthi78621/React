import React, { Fragment } from 'react';
import './Section.css'
import App from './App';
import a from './Images/OIP.jpeg'
import b from '/vite.svg'


function Hello(){

    // var a =20;
    return <>
    <h1 className='h1'>Section Component</h1>
   <img src="/Images/nature.jpeg" alt="" />
   <img src={a} alt="" />
   <img src={b} alt="" />

    </>
}

export default Hello;


// props : shared data or value from one component to another component