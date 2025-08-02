let cross=document.querySelector(".fa-x");
cross.addEventListener('click',function(){
    let oldDiv=document.querySelectorAll(".modal-mode");
    if(oldDiv.length>0){
        let lastModal=oldDiv[oldDiv.length-1];
        lastModal.remove();
    }
});