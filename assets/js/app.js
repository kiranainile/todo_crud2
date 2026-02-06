var cl=console.log;


const todoForm=document.getElementById('todoForm')
const todoItem=document.getElementById('todoItem')
const addTodoBtn=document.getElementById('addTodoBtn')
const updateTodoBtn=document.getElementById('updateTodoBtn')



const todoArr=[
{
	todoItem:"Angular",
	todoId:123
},
{
	todoItem:"javascript",
	todoId:124
}

]

const createLists = (arr) =>{
	let result="";
	arr.forEach((todo) =>{
	result += ` <li class="list-group-item d-flex justify-content-between" id="${todo.todoId}">
		<strong>${todo.todoItem}</strong>
		<div>
		 <i class="fa-solid fa-pen-to-square text-success" onclick="onEdit(this)"></i>
      <i class="fa-solid fa-trash text-danger" onClick="onRemove(this)"></i>
		</div>
		</li>`
	});
	todoList.innerHTML=result
}
createLists(todoArr)

function onRemove(ele){
	// cl("hii gana")
	let REMOVE_ID = ele.closest('li').id
	cl(REMOVE_ID)
	let confrimation= confirm(`are you sure, you want to remove this todo item with Id ${REMOVE_ID}`)
	
	if(confrimation){
	let getIndex = todoArr.findIndex(n =>n.todoId === REMOVE_ID)
		cl(getIndex,"hii")
		
		todoArr.splice(getganaIndex,1)
		ele.closest('li').remove()
	
		cl(" deleted this todo list ")
		Swal.fire({
			title:"data removed succesfully !!!",
			icon:"success",
			timer:1500
		});
}
}
function onEdit(ele){
    EDIT_ID = ele.closest('li').id;

    let ganaObj = todoArr.find(t => t.todoId === +EDIT_ID);

    if(!ganaObj) return;

    todoItem.value = ganaObj.todoItem;

    addTodoBtn.classList.add('d-none');
    updateTodoBtn.classList.remove('d-none');
}
//Edit End //

function onTodoupdate(){
	let UPDATE_TODO ={
		todoItem:todoItem.value,
		todoId:EDIT_ID
	}
	// cl(UPDATE_TODO)
	let getIndex = todoArr.findIndex(t =>{
		return t.todoId === EDIT_ID
	})
	todoArr[getIndex] = UPDATE_TODO
	updateTodoBtn.classList.add('d-none');
    addTodoBtn.classList.remove('d-none');
	let li=document.getElementById(EDIT_ID).firstElementChild
	li.innerText = UPDATE_TODO .todoItem
	
}

//UpdateTodo End 


function onSubEve(eve){
	eve.preventDefault()
	// cl(eve)
	
	let TODOOBJ={
		todoItem:todoItem.value,
		todoId:Date.now().toString()
	}
	todoForm.reset()
	// cl(TODOOBJ)
	todoArr.push(TODOOBJ)
	createLists(todoArr)
	
	let li=document.createElement('li')
	li.id= TODOOBJ.todoItem
	li.className=`list-group-item d-flex justify-content-between`
	
	li.innerHTML=`
	<strong>${TODOOBJ.todoItem}</strong>
	<div>
	 <i class="fa-solid fa-pen-to-square text-success" onclick="onEdit(this)"></i>
      <i class="fa-solid fa-trash text-danger" onClick="onRemove(this)"></i>
	</div>
	`
	todoList.append(li)
	
	Swal.fire({
		title:`New todo item added successfully!!!`,
		timer:1500,
		icon:`success`
	})
}





updateTodoBtn.addEventListener("click",onTodoupdate)
todoForm.addEventListener("submit",onSubEve)










































