import React from 'react'
import Education from './Education'
import Contact from './Contact'
import { Button } from 'react-bootstrap';

function Homee() {
    
  const person = {
    pname: "John",
    page: 30,
    plocation: "chennai",
    pskills: ["react", "Java", "Html", "CSS"],

    peducation: {
      school: {
        sname: "ABC School",
        syear: 2010
      },
      clg: {
        clgname: "xyz",
        clgyear: 2022,
      }
    },

    pcontact: {
      email: "john@gmail.com",
      phone: 1234567890,
    }
  };

  return (
    <>
      <h1>Homee component</h1>

      <p>pname: {person.pname}</p>
      <p>page: {person.page}</p>
      <p>plocation: {person.plocation}</p>
<ul>pskills:
  {person.pskills.map((x)=>{
    return <li>{x}</li>
  })} </ul>

      <Education edu={person.peducation} />
      <Contact contact={person.pcontact} />
      <button className='btn btn-primary'>click me</button>
      <Button variant='danger' >Primary</Button>
    </>
  )
}
  
export default Homee
