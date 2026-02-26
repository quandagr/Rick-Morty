import React, { use } from 'react'
import { useState, useEffect } from 'react'
//import { Navbar } from '../Component/Navbar'
import { Card } from '../Component/card'

export const CharacterDossier = () => {
const [character, setCharacter] = useState({})
const [name, setName] = useState("Alive")
const [status, setStatus] = useState("")
const [isDead, setIsDead] = useState(false)
const [id, setId] = useState(1)
const [img, setImg] = useState("null")


 const fetchCharacter = async (id) => {
        try {
            const response = await fetch(`https://rickandmortyapi.com/api/character/${id}`)
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`)
            }
            const data = await response.json()

            setCharacter(data)
            setName(data.name)
            setStatus(data.status)
            setImg(data.image)
            setIsDead(data.status === "Dead")
        }catch(error) {
            console.error("Error fetching character data:", error)
            alert("Failed to fetch character data. Please try again.")
        }
       
    }

    function togglestatus() {
        setIsDead(!isDead)
    if (isDead) {
        setStatus("Dead")
    } else {
        setStatus("Alive")
    }}
    const cardStyle = {
        width: "18rem",
        padding: "1rem",
        border: "1px solid #ccc",
        backgroundColor: isDead ? "#413f3f" : "hsl(312, 91%, 9%)"
    }

useEffect(() => {
    fetchCharacter(1)
}, [])


  return (
    <div className='m-4'>
        {/* prompts--are the name, status, and image tags */}
      <div className="card" style={cardStyle}>
      <Card name={name} status={status} img={img} /></div>
      <p>{isDead ? "This character is dead" : "This character is alive"}</p>
      <input type="number" placeholder="Character ID" value={id} onChange={(e) => setId(e.target.value)}/>
      <button onClick={() => fetchCharacter(id)}>Fetch Character</button>
      <button onClick={() => togglestatus()}>Toggle Character Info</button>
    
    </div>
  )
}


export default CharacterDossier;