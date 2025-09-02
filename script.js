// // Dom Manipulation

// // Sellecting
// // ById

// const container = document.getElementById('container')

// console.log(container);

// // Selecting By ClassName

// const listItems = document.getElementsByClassName('list-items');

// console.log(listItems)


// // Apendding

// const ul = document.querySelector('ul');

// const li = document.createElement('li');

// ul.append(li);

// console.log(ul);

const revealBtn = document.querySelector('.reveal-btn');

const mainText = document.querySelector('.main-text');

function hidenContent(){

    if(mainText.classList.contains('reveal-btn')){
        mainText.classList.remove('reveal-btn')
    } else {
        mainText.classList.add('reveal-btn')
    }
}

revealBtn.addEventListener('click', hidenContent);


