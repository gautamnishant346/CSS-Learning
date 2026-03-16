const form = document.querySelector("form");
const input = document.querySelector("input");
const result = document.getElementById("result");

form.addEventListener('submit',(e)=>{
    e.preventDefault();

    const text = input.value.trim();
    if(text == "")
        return;

    const parent = document.createElement("div");
    parent.style.marginTop = "50px"
    parent.style.marginLeft = "100px"

    const task = document.createElement("span");
    task.textContent = text;
    task.style.fontSize = "30px"
    task.style.marginRight = "20px"
    
    const doneButton = document.createElement("button");
    doneButton.textContent = "Done"
    doneButton.style.width = "150px";
    doneButton.style.height = "40px";
    doneButton.style.borderRadius = "12px";
    doneButton.style.border = "none";
    doneButton.style.background = "green";
    doneButton.style.color = "white";
    doneButton.style.fontSize = "20px";
    doneButton.style.marginLeft = "20px";

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete"
    deleteButton.style.width = "150px";
    deleteButton.style.height = "40px";
    deleteButton.style.borderRadius = "12px";
    deleteButton.style.border = "none";
    deleteButton.style.background = "red";
    deleteButton.style.color = "white";
    deleteButton.style.fontSize = "20px";
    deleteButton.style.marginLeft = "20px";


    parent.append(task);
    result.append(parent);

    doneButton.addEventListener('click',()=>{
        task.style.textDecoration = "line-through"
        task.style.color = "grey"
    })

    deleteButton.addEventListener('click',()=>{
        parent.remove();
    })

    form.reset();
})