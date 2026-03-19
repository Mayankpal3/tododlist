const myArray = [];
myList();
function myList(){
  let myArrayHTML ='';

  if (myArray.length === 0) {
    document.querySelector('.div').innerHTML =
      '<div class="empty">No tasks yet. Add one above.</div>';
    return;
  }

  for (let i = 0; i < myArray.length; i++) {
    const my = myArray[i];
    const { name, duedate } = my;
    const HTML =
      `<div class="task-name">${name}</div>
       <div class="task-date">${duedate}</div>
        <button class="b2" onclick="
        myArray.splice(${i},1);
        myList();
        ">
        DELETE
        </button>`;
    myArrayHTML += HTML;
  }

document.querySelector('.div')
.innerHTML = myArrayHTML;
}
function hello1(){
  const inputElement = document.querySelector('.name1');
  const name = inputElement.value.trim();

  const inputElement1 = document.querySelector('.date1');
  const duedate = inputElement1.value;

  if (!name && !duedate) return;

  myArray.push({
    name,
    duedate
});
  console.log(myArray);

  inputElement.value='';
  inputElement1.value='';

  myList();
}


