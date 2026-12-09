import { useState } from 'react'
import { PersonalInfo } from './components/PersonalInfo.jsx';
import { Experience } from './components/Experience.jsx';
import './styles/styles.css'


function App() {
  const [isEdit, setIsEdit] = useState(true);

  function submitHandler(){
    setIsEdit(false);
  }

  function editHandler(){
    setIsEdit(true);
  }

  return (
    <main>
      <h1>CV Generator</h1>
      <h2>Personal Info</h2>
      <PersonalInfo isEdit={isEdit} />
      <h2>Work Experience</h2>
      <Experience isEdit={isEdit} />

      <div className='button-div'>
        <button onClick={editHandler}>Edit</button>
        <button onClick={submitHandler}>Submit</button>
      </div>
    </main>

  )
}

export default App
