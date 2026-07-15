var taskName = document.querySelector('#taskName');
var btn = document.querySelector('#btn');
var taskList = document.querySelector('#taskList');

btn.addEventListener('click', () => {
    let tmp = taskName.value.trim(); 
    if (tmp) {
        let liEle = document.createElement("li");
        liEle.innerHTML = tmp;
        liEle.addEventListener('click', () => {
            liEle.classList.toggle('completed');
        });
        taskList.appendChild(liEle);
        taskName.value = ""; // clear input box
    }
});