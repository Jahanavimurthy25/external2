function Contact(){
    return(
      <div>
        <h1>Contact page</h1>
        <p>phno:2345663222</p>
        <p>email:aghgsd@kjsjhd</p>
      </div>
    );
}
export default Contact;
import React from "react";
import PostList from "./Components/PostList";
function App(){
  return(
    <div>
        <h1>Axios Data Fetch</h1>
       <PostList/>
    </div>
  );
}
export default App;
