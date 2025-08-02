// let modal=document.querySelector(".modal-mode");
let plus=document.querySelector(".fa-plus");
const ticketCont= document.querySelector('.ticket-cont');
let isModal=false;
plus.addEventListener('click',function(){
isModal=!isModal;
if(isModal){
    modal.style.display='flex';
}else{
     modal.style.display='none';
}
})

plus.addEventListener('click',function(){
   let newDiv=document.createElement("div");
    newDiv.classList.add("modal-mode");

newDiv.innerHTML=`
<textarea class="sections-scheama"></textarea>
        <div class="priority-colors">
            <div class="lightpink-color all-active active"></div>
                <div class="lightgreen-color all-active"></div>
                <div class="lightblue-color all-active"></div>
                <div class="black-color all-active"></div>
            </div>
    `;
   document.body.appendChild(newDiv);
});