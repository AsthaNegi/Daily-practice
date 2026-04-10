const tabsData = [
  {
    id: "tab1",
    title: "Tab 1",
    content: "This is a content for Tab 1",
  },
  {
    id: "tab2",
    title: "Tab 2",
    content: "This is a content for Tab 2",
  },
  {
    id: "tab3",
    title: "Tab 3",
    content: "This is a content for Tab 3",
  },
  // Add more tabs object as needed
];

document.addEventListener("DOMContentLoaded",()=>{
   let activeTab=tabsData[0].id;


    function renderTabs(){
      
    const tabsContainer=document.getElementById("tabsContainer");
    const tabsContent =document.querySelector("#tabsContent");

    tabsData.forEach((tab)=>{
      const tabContainer= document.createElement("button"); 
      tabContainer.classList.add("tabLinks"); 
      tabContainer.setAttribute("data-tab",tab.id);
      tabContainer.textContent=tab.title;
      tabsContainer.appendChild(tabContainer);

      const tabContent=document.createElement("div");
      tabContent.classList.add("tabContent");
      tabContent.id=tab.id;
      tabContent.innerHTML=`<h1>${tab.title}</h1><p>${tab.content}</p>`;
      tabsContent.appendChild(tabContent);
    });

     tabsContainer.addEventListener("click",(e)=>{
        if(e.target.matches(".tabLinks")){
            //user clicked on tab
            const tabId=e.target.getAttribute("data-tab");
            if(activeTab!==tabId){
              activeTab=tabId;
              openTabs(tabId);
            }
        }
     });

     function openTabs(tabId){
       const tabLinks= document.querySelectorAll(".tabLinks");
       const tabContent=document.querySelectorAll(".tabContent");

       tabLinks.forEach((tab)=>tab.classList.remove(".active"));
       tabContent.forEach((tab)=>tab.classList.remove(".active"));
       
       document.getElementById(tabId).classList.add("active");
       document.querySelector(`button[data-tab=${tabId}]`).classList.add("active");
     }

    }
    
    renderTabs();
    document.getElementById(activeTab).classList.add("active");
    document.querySelector(`button[data-tab=${activeTab}]`).classList.add("active");
});