import React from 'react'

const Student = (p) => {

    const handleExit = ()=>{
        const time = new Date().toLocaleTimeString();
        console.log(p.name + " יצאת בשעה " + time)   
        p.onExit();
    } 
  return (
    <div>
      <h2>{p.name}</h2>
    <p>ממוצע ציונים: {p.average}</p>
{p.average > 90 ? "תלמיד מצטיין" : ""}
{p.average<60? "טעון שיפור" : ""}
<button onClick={handleExit}  >יציאה מבית הספר</button>
    </div>
  )
}

export default Student