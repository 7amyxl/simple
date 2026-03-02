const myBtn = document.getElementById('btn-id');

myBtn.addEventListener("click", () =>{
    document.body.style.backgroundColor = "#000000"
    document.body.style.color = "#FFFFFF"

    
    if(myBtn.textContent === 'Click Me'){
        myBtn.textContent = 'Click Me again!'

    }else if(myBtn.textContent === 'Click Me again!'){
        document.body.style.backgroundColor = '#FFFFFF'
        document.body.style.color = '#000000'

        myBtn.textContent = 'Click Me'
    }


})
