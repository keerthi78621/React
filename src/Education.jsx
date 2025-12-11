import React from 'react'

function Education({ edu }) {
  return (
    <>
      <h2>Education Details</h2>
      <p>School Name: {edu.school.sname}</p>
      <p>School Year: {edu.school.syear}</p>
      <p>College Name: {edu.clg.clgname}</p>
      <p>College Year: {edu.clg.clgyear}</p>
    </>
  )
}

export default Education
