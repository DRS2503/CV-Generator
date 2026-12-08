import { useState } from 'react'

export function PersonalInfo({ isEdit }){
  const [info, setInfo] = useState({
    first:"Derek", 
    last:"Schramm", 
    tel:"111-111-1111", 
    email:"drschramm@gmail.com"
  })

  function handleChange(e){
    const { name, value } = e.target;
    setInfo({ ...info, [name]: value });
  }

  if(!isEdit){
    return(
      <section>
        <h1>{info.first} {info.last}</h1>
        <div className='flex-gap'>
          <p>{info.tel}</p>
          <p>{info.email}</p>
        </div>
      </section>
    )
  }
    
  return(
    <section>
        <div className='label-container'>
          <label for='first'>First Name:</label>
          <input value={info.first} id='first' name='first' type='text' onChange={handleChange}></input>
        </div>
        <div className='label-container'>
          <label for='last'>Last Name:</label>
          <input value={info.last} id='last' name='last' type='text'></input>
        </div>
        <div className='label-container'>
          <label for='tel'>Phone:</label>
          <input value={info.tel} id='tel' name='tel' type='text'></input>
        </div>
        <div className='label-container'>
          <label for='email'>Email:</label>
          <input value={info.email} id='email' name='email' type='text'></input>
        </div>
    </section>
    )
}