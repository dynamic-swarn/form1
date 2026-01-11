const form = document.querySelector("form");
const outputDiv = document.querySelector(".output");
let submitBtn = document.querySelector("#submit");

// Add Event :
// const mouse = document.querySelector("#mouse");

// mouse.addEventListener("mouseover", () => {
//   console.log("Mouse over");
// });
// mouse.addEventListener("mouseout", () => {
//   console.log("Mouse out");
// });

submitBtn.addEventListener("click", append);

function append(e) {
  e.preventDefault();
  //   console.log(e);

  let username = document.querySelector("#username").value;
  let useremail = document.querySelector("#useremail").value;
  let userpassword = document.querySelector("#userepass").value;

  // Create a html element

  const table = document.createElement("table");
  table.border = "1";
  table.cellPadding = "8";
  table.style.marginTop = "20px";

  table.innerHTML = `<tr><th>Field</th><th>Value</th></tr>
      <tr><td>Username</td><td>${username}</td></tr>
      <tr><td>Email</td><td>${useremail}</td></tr>
      <tr><td>Password</td><td>${userpassword}</td></tr>
    `;

  outputDiv.innerHTML = null;
  outputDiv.append(table);

  //   form.reset();
  username = document.querySelector("#username").value = null;
  useremail = document.querySelector("#useremail").value = null;
  userpassword = document.querySelector("#userepass").value = null;
}
