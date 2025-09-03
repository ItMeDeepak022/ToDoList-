 let Todolist=[]  //array
 
        let form=document.querySelector('#formId')
       
        
// -----------To find the input value by using (e.target.ueserText.value)----------

         form.addEventListener("submit",(e)=>{
            
          
           let usertodo=e.target.userText.value.toLowerCase();
           if(!Todolist.includes(usertodo))
           {
              Todolist.push(usertodo)
              DisplayToDolist();
           }
          else
          alert("Allreday exits")
           

           

           e.target.reset()
           e.preventDefault();
        })


        let body=document.querySelector("body")

           body.addEventListener("contextmenu",(e)=>{
           e.preventDefault();
           })
        

         let todoUL=document.querySelector(".todo-list")

        // --------------------Display the value inside Ul------------------

         let DisplayToDolist=()=>{

            let liItem=" "
            Todolist.forEach((value,index)=>{
                liItem+=`<li>${index+1} ${value}<button btnId="${index}">Delete</button></li>`
               })
               todoUL.innerHTML=liItem;
         }
            // Create a custum attribut
            //     give name like btnId="index" means index of array like 0 1 2 3 4

            //     access the custum attribute like  getAttribute("btnId")
             
    
        //   ------------------------------------Delet value inside the arrays--------


         todoUL.addEventListener("click",(e)=>{
            
               if(e.target.tagName=="BUTTON"){
                     let delindex=e.target.getAttribute("btnId");
                
          Todolist.splice(delindex,1) //use splice() for delet the value inside the array
          DisplayToDolist();
                    

               }
         })
         

        