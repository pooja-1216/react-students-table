import React, { useState, useEffect } from "react";

function StudentForm({ addStudent, editData, updateStudent }) {

const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [age, setAge] = useState("");

useEffect(() => {

if (editData) {
setName(editData.name);
setEmail(editData.email);
setAge(editData.age);
}

}, [editData]);

const handleSubmit = (e) => {

e.preventDefault();

if (!name || !email || !age) {
alert("All fields are required");
return;
}

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if (!emailRegex.test(email)) {
alert("Enter valid email");
return;
}

if (editData) {

updateStudent({
id: editData.id,
name,
email,
age
});

} else {

addStudent({
id: Date.now(),
name,
email,
age
});

}

setName("");
setEmail("");
setAge("");

};

return (

<form onSubmit={handleSubmit}>

<input
placeholder="Name"
value={name}
onChange={(e) => setName(e.target.value)}
/>

<input
placeholder="Email"
value={email}
onChange={(e) => setEmail(e.target.value)}
/>

<input
placeholder="Age"
value={age}
onChange={(e) => setAge(e.target.value)}
/>

<button type="submit">
{editData ? "Update Student" : "Add Student"}
</button>

</form>

);

}

export default StudentForm;