import {useState} from "react";

const tabsData=[{id:1,title:"tab1",content:"This is tab1 "},{id:2,title:"Tab2",content:"This is tab2"},
    {id:3,title:"tab3",content:"This is tab3"}];

const Tabs=()=>{

    const [activeTab,setActiveTab]=useState(1);


    return(
        <>
          <div className="tabs-container">
            {tabsData.map((tab)=>(<button key={tab.id} onClick={(e)=>setActiveTab(tab.id)}>{tab.title}</button>))}
          </div>
          <div className={`tabs-content`} >
            {tabsData.map((tab)=>(
             <div className={`tabContent ${activeTab===tab.id?"active":""}`} key={tab.id}>
                {activeTab===tab.id &&(
                    <>
                    <h1>{tab.title}</h1>
                    <p>{tab.content}</p>
                    </>
                )}
            </div>    
            ))}
          </div>
        </>
    );
}

export default Tabs;