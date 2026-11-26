import React from 'react'

const PersonalDetails = () => {
    const handleChange= (e)=>
    {
        console.log("typing");
        console.log(e.target.value);
    }
    const handleSubmit= (e)=>{
        e.preventDefault();
        alert("הטופס נשלח בהצלחה");

    }


  return (
    <form  onSubmit={handleSubmit}>
    <h1>פרטים אישיים</h1>
    <label >שם</label>
    <input type="text" onChange={handleChange} />
    <label>מייל</label>
    <input type="email" onChange={handleChange}/>
    <label>טלפון</label>
    <input type="tel" onChange={handleChange}/>
    <button type="submit" >שליחה</button>
    </form>
  )
}

export default PersonalDetails