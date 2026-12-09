import { useState } from 'react'

export function PersonalInfo({ isEdit }){
  const [info, setInfo] = useState({
    first:"Derek", 
    last:"Schramm", 
    tel:"586-651-1355", 
    email:"drschramm33@gmail.com"
  })

  function handleChange(e){
    const { name, value } = e.target;
    setInfo({ ...info, [name]: value });
  }

  if(!isEdit){
    return(
      <section className='personal-info'>
        <h1 className='title'>{info.first} {info.last}</h1>
        <div className='flex-gap'>
          <p>{info.tel}</p>
          <p>{info.email}</p>
        </div>
      </section>
    )
  }
    
  return(
    <section>
      <h2>Personal Info</h2>
      <div className='flex-gap'>
        <div className='label-container'>
          <label htmlFor='first'>First Name: </label>
          <input value={info.first} id='first' name='first' type='text' onChange={handleChange}></input>
        </div>
        <div className='label-container'>
          <label htmlFor='last'>Last Name: </label>
          <input value={info.last} id='last' name='last' type='text' onChange={handleChange}></input>
        </div>
      </div>
      <div className='flex-gap'>
        <div className='label-container'>
          <label htmlFor='tel'>Phone: </label>
          <input value={info.tel} id='tel' name='tel' type='text' onChange={handleChange}></input>
        </div>
        <div className='label-container'>
          <label htmlFor='email'>Email: </label>
          <input value={info.email} id='email' name='email' type='text' onChange={handleChange}></input>
        </div>
      </div>
    </section>
    )
}