let modal=document.querySelector(".modal-mode");
let maincont=document.querySelector('.main-cont');


function createTicket(text,modalPriorotyColor) {
    let newTicket = document.createElement('div');
    newTicket.classList.add('ticket-cont');
    const colorMap = {
        'lightpink-color': 'pink',
        'lightgreen-color': 'green',
        'lightblue-color': 'blue',
        'black-color': 'black'
    };
const backgroundColor = colorMap[modalPriorotyColor] || 'pink';

    newTicket.innerHTML = `
     <div class="ticket-color" style="background-color: ${backgroundColor};"></div>
      <div class="ticket-id">123</div>
      <div class="ticket-area">${text}</div>
      <div class="ticket-lock">
          <i class="fa-solid fa-lock"></i>
      </div>
    `;
    maincont.appendChild(newTicket); 
}

//color adding to html
let modalPriorotyColor="lightpink-color";
const dynamicTable=document.querySelectorAll('.all-active');
dynamicTable.forEach(function(choosenColor){
choosenColor.addEventListener('click',function(){
    dynamicTable.forEach(function(deleteCurrent){
    deleteCurrent.classList.remove('active');    
});
choosenColor.classList.add('active');

modalPriorotyColor=choosenColor.classList[0];
});
});

//MODAL PRINTING KEY BY SHIFT
let textArea = document.querySelector('.sections-scheama');
textArea.addEventListener('keydown',function(e){
   let text=textArea.value;
    console.log(modalPriorotyColor);
    if (e.key === 'Enter') {
    console.log("ENTER KEY is working");
       console.log(text,modalPriorotyColor);
  createTicket(text,modalPriorotyColor);
  modal.style.display = 'none';
  textArea.value = '';
    }else{
        console.log("KEY IS NOT");
    }
});

