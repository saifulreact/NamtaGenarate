let saiful=document.querySelector('.input_name')
let oli=document.querySelector('.button_name')
let nazmin=document.querySelector('.result')

oli.addEventListener('click',()=>{


   if(saiful.value== ''){
    prompt('what you want')
   }else{
    for(let i=1;i<11;i++){
        nazmin.innerHTML+=saiful.value+' x '+i+' = '+saiful.value*i+'<br>'

        
    }
   }



})


// animation code 
  AOS.init();
