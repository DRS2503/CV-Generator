import { useState } from "react";
import { EducationEntry } from "./EducationEntry.jsx";

export function Education({ isEdit }) {
  const [entries, setEntries] = useState([createEntry()]);

  function createEntry() {
    return {
      id: crypto.randomUUID(),
      university: 'Oakland University',
      degree: 'Bachlores of Science in computer science',
      year: '2025',
      gpa: '3.7'
    }
  }

  function addEntry() {
    setEntries([...entries, createEntry()]);
  }

  function deleteEntry(id) {
    setEntries(prev => prev.filter(entry =>
      entry.id !== id
    ))
  }

  function handleChange(id, changes) {
    setEntries(entries.map(entry =>
      entry.id === id ? { ...entry, ...changes } : entry
    ))
  }

  if (isEdit) {
    return (
      <>
        <div className="flex-between">
          <h2>Education</h2>
          <div>
            <button onClick={addEntry}>Add Education</button>
          </div>
        </div>
        
        {entries.map(entry =>
          <EducationEntry
            key={entry.id}
            entry={entry}
            isEdit={isEdit}
            deleteEntry={deleteEntry}
            handleChange={handleChange}
          />
        )}
      </>
    )
  }

  return (
    <>
      {entries.map(entry =>
        <EducationEntry
          key={entry.id}
          entry={entry}
          isEdit={isEdit}
          deleteEntry={deleteEntry}
          handleChange={handleChange}
        />
      )}
    </>
  )
}