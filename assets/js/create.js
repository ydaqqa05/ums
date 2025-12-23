const createUserForm=document.forms['addUserForm'];
createUserForm.addEventListener("submit",async(e)=>{
    e.preventDefault();
    const formData = new FormData(createUserForm);

// formData.forEach((value)=>{
//     console.log(value)
// })
const response=await axios.post(`http://ums12.runasp.net/api/users`,formData);


})
