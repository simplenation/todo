let input = document.getElementById('input');
let msg = document.getElementById('msg');
let addtodo = document.getElementById('addtodo');
let emptyul = document.getElementById('display');

addtodo.addEventListener('click', function (e) {
    e.preventDefault();
    let list;

    if (input.value === '') {
        msg.innerHTML = 'please add a "to-do"';
        input.style.border = 'solid 2px red';

        setTimeout(() => {
            msg.innerHTML = '';
        }, 3000);
    }else{
        list = document.createElement('li');
        console.log(list);

        list.innerHTML = input.value;

        emptyul.appendChild(list);

        input.value = '';

        list.addEventListener('click', function () {
            list.style.color = 'green';
            list.style.textDecoration = 'line-through';
        })

        list.addEventListener('dblclick', function () {
            list.style.display = 'none'
        })
    }
})