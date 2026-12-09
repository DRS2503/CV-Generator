import { useState } from "react";

export function ExperienceEntry({ isEdit, entry, onDelete, updateEntry }) {
  function handleChange(e){
    const { name, value } = e.target;
    updateEntry(entry.id, {[name]: value})
  }


  if (!isEdit) {
    return (
      <div className="entry">
        <div className="flex-between">
          <h3>{entry.company}</h3>
          <p>{entry.startDate} – {entry.endDate}</p>
        </div>
        <i>{entry.role}</i>
        <p>{entry.description}</p>


      </div>
    )
  }

  return (
    <section>
      <h2>Work Experience</h2>
      <div className='flex-gap'>
        <div className='label-container'>
          <label htmlFor='company'>Company: </label>
          <input value={entry.company} id='company' name='company' type='text' onChange={handleChange}></input>
        </div>
        <div className='label-container'>
          <label htmlFor='role'>Role: </label>
          <input value={entry.role} id='role' name='role' type='text' onChange={handleChange}></input>
        </div>
      </div>
      <div className='flex-gap'>
        <div className='label-container'>
            <label htmlFor='startDate'>Start: </label>
            <input value={entry.startDate} id='startDate' name='startDate' type='text' onChange={handleChange}></input>
        </div>
        <div className='label-container'>
            <label htmlFor='endDate'>End: </label>
            <input value={entry.endDate} id='endDate' name='endDate' type='text' onChange={handleChange}></input>
        </div>
      </div>
      <div className='label-container'>
          <label htmlFor='description'>Description: </label>
          <input value={entry.description} id='description' name='description' type='text' onChange={handleChange}></input>
      </div>
      <div>
        <button onClick={() => onDelete(entry.id)}>Delete</button>
      </div>
    </section>
  )
}