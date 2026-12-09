export function EducationEntry({ entry, isEdit, deleteEntry, handleChange }) {

  function onChange(e){
    const { name, value } = e.target;
    handleChange(entry.id, {[name]: value})
  }

  if (!isEdit) {
    return (
      <>
        <div className="entry">
          <div className="flex-between">   
            <h3>{entry.university}</h3>
            <p>{entry.year}</p>
          </div>
          <div className="flex-between">
            <p>{entry.degree}</p>
            <p>{entry.gpa}</p>
          </div>
        </div>
      </>
    )
  }

  return(
    <section>
      <h2>Education</h2>
      <div className='flex-gap'>
        <div className='label-container'>
          <label htmlFor='university'>University: </label>
          <input value={entry.university} id='university' name='university' type='text' onChange={onChange}></input>
        </div>
        <div className='label-container'>
          <label htmlFor='degree'>Degree: </label>
          <input value={entry.degree} id='degree' name='degree' type='text' onChange={onChange}></input>
        </div>
      </div>

      <div className='flex-gap'>
        <div className='label-container'>
          <label htmlFor='year'>Year: </label>
          <input value={entry.year} id='year' name='year' type='text' onChange={onChange}></input>
        </div>
        <div className='label-container'>
          <label htmlFor='gpa'>GPA: </label>
          <input value={entry.gpa} id='gpa' name='gpa' type='text' onChange={onChange}></input>
        </div>
      </div>
      <div>
        <button onClick={() => deleteEntry(entry.id)}>delete</button>
      </div>
    </section>
  )

}