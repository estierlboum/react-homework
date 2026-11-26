import React from 'react'
import Student from './Student';

const handleGateOpen = () => {
    console.log("השער נפתח")
};
const students = [
    { id: 1, name: "דוד", average: 95 },
    { id: 2, name: "שרה", average: 80 },
    { id: 3, name: "יעל", average: 55 }
];
const School = () => {
return (
    <div>
        {students.map((student) => (
            <Student 
              key={student.id}
              id={student.id}
              name={student.name}
              average={student.average}
              onExit={handleGateOpen}
            />
        ))}
    </div>
)
}

export default School