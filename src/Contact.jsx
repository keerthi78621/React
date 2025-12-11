import React from 'react'

function Contact({ contact }) {
  return (
    <>
      <h2>Contact Details</h2>
      <p>Email: {contact.email}</p>
      <p>Phone: {contact.phone}</p>
    </>
  )
}

export default Contact
