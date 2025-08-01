let plus=document.querySelector(".fa-plus");

plus.addEventListener('click',function(){
   let newDiv=document.createElement("div");
    newDiv.classList.add("modal-mode");

newDiv.innerHTML=`
<textarea class="sections-scheama"></textarea>
        <div class="priority-colors">
            <div class="lightpink-color active"></div>
            <div class="lightgreen-color active"></div>
            <div class="lightblue-color active"></div>
            <div class="black-color active"></div>
        </div>
    `;

   document.body.appendChild(newDiv);
});

let cross=document.querySelector(".fa-x")


cross.addEventListener('click',function(){
    let oldDiv=document.querySelectorAll(".modal-mode");
    if(oldDiv.length>0){
        let lastModal=oldDiv[oldDiv.length-1];
        lastModal.remove();
    }
});

