import { useState } from "react";
import { ExperienceEntry } from "./ExperienceEntry.jsx";


export function Experience({ isEdit }) {
  const [entries, setEntries] = useState([createEntry()]);

  function createEntry() {
    return {
      id: crypto.randomUUID(),
      company: "Northwestern Mutual",
      role: "Technical support analyst",
      startDate: "june 2026",
      endDate: "december 2026",
      description: "I did stuff"
    }
  }

  function addEntry() {
    setEntries([...entries, createEntry()]);
  }

  function onDelete(id) {
    setEntries(prev => prev.filter(entry =>
      entry.id !== id
    ))
  }

  function updateEntry(id, changes) {
    setEntries(prev => prev.map(entry =>
      entry.id === id ? { ...entry, ...changes } : entry
    ))
  }

  if (isEdit) {
    return (
      <>
        <div className="flex-between">
          <h2>Work Experience</h2>
          <div>
            <button onClick={addEntry}>Add Work</button>
          </div>
        </div>
        {entries.map(entry =>
          <ExperienceEntry
            key={entry.id}
            entry={entry}
            isEdit={isEdit}
            updateEntry={updateEntry}
            onDelete={onDelete}
          />
        )}
      </>
    )
  }
  return (
    <>
      {entries.map(entry =>
        <ExperienceEntry
          key={entry.id}
          entry={entry}
          isEdit={isEdit}
          updateEntry={updateEntry}
          onDelete={onDelete}
        />
      )}
    </>
  )
}