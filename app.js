let form = document.querySelector("form");
let tableData = document.getElementById("tableData");
let submit = document.getElementById("submit");
let update = document.getElementById("update");

let fname = document.getElementById("fname");
let lname = document.getElementById("lname");
let email = document.getElementById("email");
let contact = document.getElementById("contact");

update.style.display = "none";
let userArray = getUserData();

if (userArray.length > 0) {
    showTableData(userArray);
}

function uuid() {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
        const r = Math.random() * 16 | 0;
        const v = c === 'x' ? r : (r & 0x3 | 0x8);
        return v.toString(16);
    });
}


function getUserData(){
    if(localStorage.getItem("user")){
        return JSON.parse(localStorage.getItem("user"));
    }
    return []
}

function handleCreate(e){
    e.preventDefault();

    let userObj = {
        firstname : fname.value,
        lastname : lname.value,
        email : email.value,
        contact : contact.value,
        id : uuid()
    };
    userArray.push(userObj)
    localStorage.setItem("user",JSON.stringify(userArray));
    showTableData(userArray);
    form.reset();
}

form.addEventListener("submit", handleCreate);

function handleEdit(e){
    let getId = e.getAttribute("data-id");
    localStorage.setItem("id",getId);
    let getLocalData = getUserData()
    let getLocalObj = getLocalData.find((user) => user.id === getId);
    fname.value = getLocalObj.firstname;
    lname.value = getLocalObj.lastname;
    email.value = getLocalObj.email;
    contact.value = getLocalObj.contact;
    
    submit.style.display = "none";
    update.style.display = "block";
    
}

function handleUpdate(){
    let getId = localStorage.getItem("id")
    // console.log("getId update", getId);

    let getLocalData = getUserData()
    // console.log("getLocalData update", getLocalData);

    let getLocalObj = getLocalData.find((user) => user.id === getId);
    // console.log("getLocalData update", getLocalData);

    if ( getLocalObj ){
        getLocalObj.firstname = fname.value;
        getLocalObj.lastname = lname.value;
        getLocalObj.email = email.value;
        getLocalObj.contact = contact.value;
    }
    // console.log("updated getLocalObj", getLocalObj);
    
    // console.log("updated getLocalData",getLocalData);
    localStorage.setItem("user",JSON.stringify(getLocalData));
    showTableData(getLocalData)
    submit.style.display = "block";
    update.style.display = "none";
    form.reset()
}

update.addEventListener("click",handleUpdate);

function handleDelete(e){
    // console.log("delete",e);
    let getId = e.getAttribute("data-id");
    // console.log("getId delete",getId);
    let getLocalData = getUserData()
    // console.log("getLocalData delete", getLocalData);
    let modifiedData = getLocalData.filter((user)=>user.id !== getId);
    // console.log(("modifiedData delete", modifiedData));
    localStorage.setItem("user",JSON.stringify(modifiedData));
    showTableData(modifiedData);
}
function showTableData(data){
    let result = "";
    data.map((user,i)=>{
        result +=` <tr>
                        <td>${i + 1}</td>
                        <td>${user.firstname}</td>
                        <td>${user.lastname}</td>
                        <td>${user.email}</td>
                        <td>${user.contact}</td>
                        <td><button onclick ="handleEdit(this)" data-id=${user.id} class="btn btn-success btn-sm">Edit</button></td>
                        <td><button onclick ="handleDelete(this)" data-id=${user.id} class="btn btn-danger btn-sm">Delete</button></td>
                    </tr>`
    })
    tableData.innerHTML = result;
}