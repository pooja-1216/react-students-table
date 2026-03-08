import React, { useState, useEffect } from "react";
import StudentForm from "./Components/StudentForm";
import StudentTable from "./Components/StudentTable";
import studentsData from "./data/students.json";
import * as XLSX from "xlsx";
import "./App.css";

function App() {

const [students,setStudents] = useState([]);
const [editData,setEditData] = useState(null);
const [loading,setLoading] = useState(true);

useEffect(()=>{
setTimeout(()=>{
setStudents(studentsData);
setLoading(false);
},1000);
},[]);

const addStudent = (student)=>{
setStudents([...students,student]);
};

const deleteStudent = (id)=>{
if(window.confirm("Delete student?")){
setStudents(students.filter(s=>s.id!==id));
}
};

const editStudent = (student)=>{
setEditData(student);
};

const updateStudent = (student)=>{
setStudents(
students.map(s=>s.id===student.id?student:s)
);
setEditData(null);
};

const downloadExcel = ()=>{

const ws = XLSX.utils.json_to_sheet(students);
const wb = XLSX.utils.book_new();

XLSX.utils.book_append_sheet(wb,ws,"Students");

XLSX.writeFile(wb,"students.xlsx");

};

if(loading){
return <h2>Loading...</h2>;
}

return (

<div>

<h1>Students Table</h1>

<button onClick={downloadExcel}>
Download Excel
</button>

<StudentForm
addStudent={addStudent}
editData={editData}
updateStudent={updateStudent}
/>

<StudentTable
students={students}
deleteStudent={deleteStudent}
editStudent={editStudent}
/>

</div>

);

}

export default App;