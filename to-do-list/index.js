document.addEventListener("DOMContentLoaded",()=>{
    const toDoForm=document.querySelector(".to-do-form");
    const toDoList=document.querySelector(".to-do-list");
    const toDoInput=document.querySelector(".to-do-input");
    const toDoSubmit=document.querySelector(".to-do-submit");
    let editMode=false;
    let editItem=null;
    
    toDoForm.addEventListener("submit",(e)=>{
       e.preventDefault();
       const toDoText=toDoInput.value;
       
       if(toDoText!==""){
         //then only we will proceed
         if(editMode){
            editItem.firstChild.textContent=toDoText;
            toDoSubmit.textContent=`Add task`;
            editMode=false;
            editItem=null;
         }   
         else{
            addTask(toDoText);
         }
         toDoInput.value="";
       }

       toDoList.addEventListener("click",(e)=>{
            const target=e.target;

            if(target.tagName==="BUTTON"){
                const toDoItem=target.parentNode;

                if(target.textContent==="Edit"){
                     editMode=true;
                     editItem=toDoItem;
                     toDoInput.value=toDoItem.firstChild.textContent;
                     toDoSubmit.textContent=`Edit Task`;
                     toDoInput.focus();
                }
                else if(target.textContent==="Remove"){
                    toDoItem.remove();
                }
            }
       });

       function addTask(toDoText){
          const toDoItem= document.createElement("li");
          const editBtn=document.createElement("button");
          const removeBtn=document.createElement("button");

          toDoItem.innerHTML=`<span>${toDoText}</span>`;
          editBtn.textContent=`Edit`;
          removeBtn.textContent=`Remove`;
          
          toDoItem.appendChild(editBtn);
          toDoItem.appendChild(removeBtn);
          
          toDoList.appendChild(toDoItem);
       }

       

    });

});