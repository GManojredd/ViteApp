import React from "react";

function Employee({ name, age }) {
  // console.log(name, age);
  return (
    <div>
      <h6>Naame : {name}</h6>
      <h6>age :{age}</h6>
    </div>
  );
}

export default Employee;
