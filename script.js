const input = document.getElementById("input-container");
const list = document.getElementById("list-container");

function addTask(){
    if(input.value ===''){
        alert("You must wite something!");}
    else{
    //  li
        let li = document.createElement("li");
        li.innerHTML = input.value;
        list.appendChild(li);
        // ✏️
        let editBtn = document.createElement("editBtn");
        editBtn.innerHTML = "✏️";
        editBtn.classList.add("edit");
        li.appendChild(editBtn);
        // delete (x)
        let span = document.createElement("span");
        span.innerHTML = "\u00d7";
        li.appendChild(span);}
    input.value = "";
    saveDaata();
 }

list.addEventListener("click",function(e){
    const target = e.target;

    if (e.target.tagName === "LI"){
        e.target.classList.toggle("checked");
        saveDaata();
    }
    else if (e.target.tagName === "SPAN"){
        e.target.parentElement.remove();
        saveDaata();
    }
    // correct
    else if (target.classList.contains("edit")) {
        const li = target.parentElement;
        const currentText = li.childNodes[0].textContent.trim();
		
        const inputEdit = document.createElement("input");
        inputEdit.type = "text";
        inputEdit.value = currentText;
        inputEdit.classList.add("edit-input");
		
        li.childNodes[0].replaceWith(inputEdit);
        inputEdit.focus();
		
        inputEdit.addEventListener("keypress", (e) => {
          if (e.key === "Enter") {
            saveEditedText(li, inputEdit.value);
          }
        });
		
        inputEdit.addEventListener("blur", () => {
          saveEditedText(li, inputEdit.value);
        });
      }
    },false);

function saveEditedText(li, newText) {
    li.childNodes[0].replaceWith(document.createTextNode(newText));
}

// Save data to localStorage
function saveDaata(){
    localStorage.setItem("data", list.innerHTML)
}
function showtask(){
    list.innerHTML = localStorage.getItem("data")
}
showtask();