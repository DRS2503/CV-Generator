import { useState } from 'react'
import { PersonalInfo } from './components/PersonalInfo.jsx';
import { Experience } from './components/Experience.jsx';
import { Education } from './components/Education.jsx';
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
      <div className='container'>
        <PersonalInfo isEdit={isEdit} />
        <hr></hr>
        <Education isEdit={isEdit} />
        <hr></hr>
        <Experience isEdit={isEdit} />
        <hr></hr>
        <div className='button-div'>
          <button onClick={editHandler}>Edit</button>
          <button onClick={submitHandler}>Submit</button>
        </div>
      </div>
    </main>

  )
}

export default App
