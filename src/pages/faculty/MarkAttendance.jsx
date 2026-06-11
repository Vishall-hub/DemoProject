import {useState} from "react";

function MarkAttendance(){

const students=[
{
roll:"CS101",
name:"Rahul"
},
{
roll:"CS102",
name:"Amit"
}
];

return(

<div>

<h2>Mark Attendance</h2>

<table>

<thead>

<tr>
<th>Roll</th>
<th>Name</th>
<th>Status</th>
</tr>

</thead>

<tbody>

{
students.map(student=>(

<tr key={student.roll}>

<td>{student.roll}</td>

<td>{student.name}</td>

<td>

<select>

<option>Present</option>

<option>Absent</option>

</select>

</td>

</tr>

))
}

</tbody>

</table>

<button>Submit Attendance</button>

</div>

)

}

export default MarkAttendance;