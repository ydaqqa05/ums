const getUsers= async()=>{
const response= await axios.get(`http://ums12.runasp.net/api/users`);
return response.data;
}
const displayUsers=async()=>{
    const result=await getUsers();
    const users=result.users.map((user)=>{
return `
<tr>
<td class ="">${ user.name}</td>
<td ><img src="${ user.imageUrl}" width="100px"/></td>
<td ><button class='btn btn-danger' onclick=deleteUser(${user.id})>Delete</button></td>
</tr>

`
    }).join('');
    
    document.querySelector(".users .users_data").innerHTML=users;
}
const deleteUser=async(id)=>{
    
    const response=await axios.delete(`http://ums12.runasp.net/api/users/${id}`);
}
displayUsers();

