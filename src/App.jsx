// function Greeting ({name}) {
//     return <h2>Hello, {name}</h2>;




//   const { useState } = require("react");

//   }
//   function SkillCard ({skillName, level}){
//   return(
//       <div>
//         <h3>{skillName}</h3>
//       <p>Level: {level}</p>
//     </div>
//     );
//   }
  
//   function App(){
//         return (
//               <div style={{display:"grid", gridTemplateColumns:"repeat(4,1fr)",border:"1px solid gray"}}>
//             <Greeting name= "Dawood"/>
//             <SkillCard skillName="Nodejs" level="Beginner"/>
//             <SkillCard skillName="HTML" level="Intermidate"/>
//             <SkillCard skillName="CSS" level= "Intermidate"/>
      
//           </div>
//         );
//       }
      
      
//       import { useState } from "react";
//       function Counter() {
//           const[count, setCount] = useState(0);
//           function increment(){
//       setCount(count + 1);
//   }
//   return (
//       <div>
//       <p>Count: {count}</p>
//       <button onClick={increment}>Add One</button>
//     </div>
//   );
// }

// function County() {
//     const [counte, setCount] = useState("");
//     return(
//           <div>
//           <input type="text" 
//           value={counte}
//           placeholder="Type your name"
//           onChange={(event) => setCount(event.target.value)}/>
//           <h2>Hello, {counte}</h2>
//         </div>
//       );
//     }

//     function ToggleBox() {
//         const [isVisible, setIsVisible] = useState(true);
//         return(
//       <div>
//       <button onClick={()=> setIsVisible(!isVisible)}>
//         {isVisible? "Hide": "Show"}
//       </button>
//       {isVisible && <p>YOu can see me!</p>}
//     </div>
//   );

// }
// export default ToggleBox;

// import { useState } from "react";
// function Counter(){
//     const[count, setCount] = useState(0);

// function Decrement(){
//     if (count > 0) {
//     setCount(count-1);
//   }

// }
//     return(
//         <div>
//         <p>Count: {count} </p>
//         <button onClick={()=> setCount(count + 1)}>
//           Add One
//         </button>
//         <button onClick={Decrement}>
//           Subtract One
//         </button>
  
  
//       </div>
//     );
//   }

  
  
//   function NameInput(){
//       const [name, setName]= useState("");
//       return(
//           <div>
//            <input type="text" placeholder="whatever you want!" value={name} onChange={(event)=> setName(event.target.value)}/>
//       <h2>Hello {name}</h2>
//           </div>
//         );
//       }

//       function ToggleBox(){
//           const[visible, setVisible] = useState(true);
//           return(
//               <div>
//                 <button onClick={()=>setVisible(!visible)}>
//                 { visible ? "Hide": "Show" }</button>
//                 {visible && <p>you can see me now! </p>}
          
//               </div>
//             );
//           }
//           function App(){
//             return(
//     <div>
//     <Counter></Counter>
//     <NameInput></NameInput>
//     <ToggleBox></ToggleBox>
//   </div>
// );
// }



// function SkillList(){
//       const skills = [
//             {id: 1, name: "javascript"},
//         {id: 2, name: "HTMl"},
//         {id: 3, name: " css"}
//       ];
//       return(
//           <ul>
//             {skills.map((skill)=>(
//                 <li key={skill.id}>{skill.name}</li>
//               ))}
//             </ul>
//           );
        
//         }
//         export default SkillList;
        
//         import { useEffect, useState } from "react";
        

//         function SkillCard({skillName, level}) {
//             return(
//             <div style={{border:" 1px solid gray",padding: "10px", margin: "10px"}}>
//       <h3>{skillName}</h3>
//       <p>Level: {level}</p>
//     </div>
//   );
// }
// function SkillList() {
//     const skills = [
//     {id:1 , skillName: "javascript ", level: " beginner"},
//     {id:2 , skillName: "css ", level: " intermediate"},
//     {id:3 , skillName: "HTML ", level: "advance "}
//   ];

// return (
//     <div>
//     {skills.map((skill)=>(
//         <SkillCard
//       key={skill.id}
//       skillName= {skill.skillName}
//       level= {skill.level}
//       />
//     ))}
//   </div>
// );
// }




// function Welcome() {
//   useEffect(()=>{console.log("compoenent has been loaded");

//   }, []);
//   return <h2>Welcome!</h2>
// }






// function Greet(){
//     useEffect(()=>{console.log("component created");  
//   });
//   return <h2>greeting</h2>
// }


// function Counter(){
//   const [count, setCount] = useState(0);
//   useEffect(()=>{
//     console.log("count is now"+count);

//   }, [count]);
//   return(
//     <div>
//       <p>Count: {count}</p>
//       <button onClick={()=> setCount(count +1)}>Add One</button>
//       <p>Count is now {count}</p>
//     </div>
//   );
// }



// function UserLists(){
//   const [user, setUser] = useState([]);

//   useEffect(()=>{
//     async function fetchUsers() { 
//         const response = await fetch("https://jsonplaceholder.typicode.com/users"); 
//         const data = await response.json();
//         setUser(data);
//     }
//     fetchUsers();
//   },[]);
//   return (
//     <ul>
//       {user.map((users)=>(
//         <li key={user.id}>{users.name}</li>
//       ))}
//     </ul>
//   );
// }
// export default UserLists;

// function SkillCard(skillName,level){
//   return(
//     <div style={{border: "1px solid gray", padding: "10px",margin: "10px"}}>
//     <h3>{skillName}</h3>
//     <p>Level: {level}</p>
//     </div>
//   );
// }

//   function SkillList(){
//   const skills =[
//       {id: 1, skillName: " HTML" ,level: " Advance"},
//       {id: 2, skillName: "CSS " ,level: " Advance"},
//       {id: 3, skillName: "JavaScript " ,level: " Intermediate"},
//       {id: 4, skillName: "Node js " ,level: " Beginner"},
//       {id: 5, skillName: "Mongo DB" ,level: "0 "}
// ];
// return(
//   <div>
//   {skills.map((skill)=>(
//    <SkillCard
//    key =  {skill.id}
//    skillName = {skill.skillName}
//     level = {skill.level}
//     />
//   ))}
//   </div>
// );
// }


// import { useEffect, useState } from "react";



// function SkillCard({skillName, level}){
//     return(
//         <div>
//             <h3>{skillName} </h3>
//             <p>Level: {level}</p>
//         </div>
//     )
// }
// function SkillList() {
//   const skills = [
//     {id: 1, skillName: " HTML", level: " Advance"},
//     {id: 2, skillName: " CSS", level: "Advance "},
//         {id: 3,  skillName: "Javascript ", level: "Intermediate "},
//         {id: 4, skillName: " Node js", level: " Beginner"},
//         {id: 5, skillName: " Mongo DB", level: "Most-Beginner"}
//       ]
//       return(
//         <div style={{border:"1px solid gray",padding: "10px", margin: "10px",display:" grid",gridTemplateColumns: "repeat(2, 1fr)"}}>
//         {skills.map((skill)=>(
//           <SkillCard
//           key = {skill.id}
//           skillName = {skill.skillName}
//           level = {skill.level}
//           />
//         ))}
//     </div>
// );
// }
// function Logger(){
//   useEffect(()=>{console.log("logger mounted" );
//   },[]);
//   return(
//     <p style={{fontSize: "2rem", fontWeight: "bold" }}>Logger is working</p>
//   )
// }
// function LiveCounter(){
//   const [count, setCount] = useState(0);
//   useEffect(()=>{
//    console.log("count is working" +count)  
//   },[count]);
//    return (
//     <div>
//       <p>Count: {count}</p>
//       <button onClick={()=> setCount(count + 1)}>Counter</button>
//     </div>
//   )
  
// }

// function App(){
//   return(
//     <div>
//       <SkillList ></SkillList>
//       <Logger></Logger>
//       <LiveCounter></LiveCounter>
//     </div>
//   )
// }
// export default App;

import { useEffect,useState } from "react";
function UserCard({name, city, email}){
    return(
      <div 
      style={{
        border: "1px solid gray",
        borderRadius: "10px",
        padding: " 10px",
        margin: "10px"
      }}>
        <h3>{name}</h3>
        <p>{city} </p>
        <p>{email} </p>
      </div>
    );
  }
    function App(){
      const [allUsers,setAllUsers] = useState([]);
      const [searchTerm, setSearchTerm] = useState("");
      const [status, setStatus] = useState("Loading");
      
      async function fetchUser() {
        try{
          const reponse = await fetch("https://jsonplaceholder.typicode.com/users");
          let data = await reponse.json();
          setAllUsers(data);
          setStatus(`Loaded ${data.length} users.`);
        }
        catch(error){
          setStatus("Failed to load users")
        }
      }
      useEffect(()=>{
        fetchUser();
      }, []);

      let filteredUsers = allUsers.filter((user)=>
      user.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    return(
     <div style={{padding: "30px"}} >
      <h1>User Directory</h1>
      <input type="text"
      placeholder="Search Users..."
      value={searchTerm}
      onChange={(e)=>setSearchTerm(e.target.value)} />
      <button onClick={fetchUser}>Reload</button>
      <p>{status} </p>
      <div style={{display: "grid",gridTemplateColumns:"repeat(auto-fit, minmax(200px, 1fr)" }}>
        {filteredUsers.map((user)=>{
          return(
          <UserCard 
          key={user.id}
          name={user.name}
          email={user.email}
          city={user.address.city}
          />
        )})}
      </div>
     </div>
    )
    }
    export default App;


  

