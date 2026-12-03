import React,{ useState,useEffect} from "react";
import axios from "axios";
function PostList(){
    const [posts,setPost]=useState([]);
    useEffect(() => {
        axios.get("https://jsonplaceholder.typicode.com/posts?_limit=5")
        .then((res)=>setPost(res.data));
    } ,[]);
    return(
        <div>
        <h2>Post Lists</h2>
        {posts.map((post,index) => (
            <p key={post.id}>{index + 1}.{post.title}</p>))
        }
        </div>
    );
};
export default PostList;