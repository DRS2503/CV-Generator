import { useState } from 'react'
import { PersonalInfo } from './components/PersonalInfo.jsx';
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
      <PersonalInfo isEdit={isEdit} />

      <div className='button-div'>
        <button onClick={editHandler}>Edit</button>
        <button onClick={submitHandler}>Submit</button>
      </div>
    </main>

  )
}

export default App
