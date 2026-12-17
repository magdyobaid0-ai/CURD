const username = document.querySelector('.username')
const password = document.querySelector('.password')
const task = document.querySelector('.task')
const email = document.querySelector('.email')


const search = document.querySelector('#search')

let tbody = document.getElementById('tbody')
console.log(tbody.innerHTML)
const but = document.querySelector('.create')

let tasks ;
var updataId;
let stat = 'create'
if(localStorage.tasks){
    tasks = JSON.parse(localStorage.tasks);
    show()

}else{
    tasks =[]
}


but.addEventListener('click',()=>{

   
    if(username.value =='' )return false
    if(password.value =='' )return false
    if(task.value =='' )return false
    if(email.value =='' )return false

    newdate ={
        username:username.value,
        password:password.value,
        task:task.value,
        email:email.value,
    }
    if(stat === 'Updata'){ 
        console.log(tasks[updataId])
        tasks[updataId] = (newdate)
        but.textContent = 'Create'
        stat = 'create'
    }else{
            tasks.push(newdate)
    }
    localStorage.setItem('tasks',JSON.stringify(tasks))
    inputClean()
     show()
    


})     
show()

function show(){
    let table= ''
    
    for(let i = 0; i< tasks.length ;i++){
        table +=`<tr>
        <td>${i+1}</td>
        <td>${tasks[i].username}</td>
        <td>${tasks[i].password}</td>
        <td>${tasks[i].task}</td>
        <td>${tasks[i].email}</td>
        <td><button id=${i} onclick=' tasksUpdate(this.id)'>update</button></td>
        <td><button id=${i} onclick="tasksDelete(this.id)">delete</button></td>
        </tr> 
        `
    }
    tbody.innerHTML = table

}


function inputClean(){
    username.value =''
    password.value =''
    task.value =''
    email.value =''
}
function tasksDelete(id){
    // console.log(id)
    
    tasks.splice(id,1)
    localStorage.setItem('tasks',JSON.stringify(tasks))
    show()
}

function tasksUpdate(id){
    username.value = tasks[id].username
    password.value =tasks[id].password
    task.value =tasks[id].task
    email.value =tasks[id].email

    but.textContent = 'Updata'
    stat = 'Updata'
    updataId = id
}
function tasksSearch(){
    let sr = search.value
    let table = ''
    for(let i = 0; i< tasks.length ;i++){
        if(tasks[i].username.includes(sr)){
            table +=`<tr>
                <td>${i+1}</td>
                <td>${tasks[i].username}</td>
                <td>${tasks[i].password}</td>
                <td>${tasks[i].task}</td>
                <td>${tasks[i].email}</td>
                <td><button id=${i} onclick=' tasksUpdate(this.id)'>update</button></td>
                <td><button id=${i} onclick="tasksDelete(this.id)">delete</button></td>
                </tr> 
                `
        }
        
    }
    tbody.innerHTML =table

}

search.addEventListener('keyup',tasksSearch)