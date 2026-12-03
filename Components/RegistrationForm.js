import React,{ useState } from "react";
function RegistrationForm(){
    const [name,setName]=useState("");
    const [email,setEmail]=useState("");
    function handlesbmit(e){
        e.preventDefault();
        alert("Name" + name + "\nEmail" + email);
    }
    return(
        <div>
            <form onSubmit={handlesbmit}>
                <input type="text" value={name} onChange={(e)=>setName(e.target.value)} placeholder="Enter your name" required />
                <br/>
                 <input type="email" value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="Enter your mail" required />
                 <br/>
                 <button type="submit">submit</button>
            
            </form>
        </div>
    );
}
export default RegistrationForm;