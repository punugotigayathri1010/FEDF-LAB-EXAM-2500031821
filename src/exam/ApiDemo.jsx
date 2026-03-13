import axios from 'axios'
import React from 'react'
import { useEffect,useState } from 'react'

export default function ApiDemo() {
    const [data,setData]=useState([])
    const [error,setError]=useState("")

    const display= async ()=>
    {
        try 
        {
          const response = await axios.get("https://dummy-json.mock.beeceptor.com/posts")
          setData(response.data)
        } catch (error) 
        {
           setError(error.message) 
        }
    }
 useEffect(() => {
    
   display()
 }, []);
  return (
    <div>
         <h2><u>Axios Demo</u></h2>
        {
            error?<b>{error}</b>:data.length==0?<b>Loading...</b>:
            <table border={1}>
                <tr>
                    <th>userId</th>
                    <th>id</th>
                    <th>title</th>
                    <th>body</th>
                    <th>link</th>
                    <th>comment_count</th>
                    

                </tr>
                {
                 data.map((post,index)=>(
            <tr key={index}>
                <td>{post.userId}</td>
                <td>{post.id}</td>
                <td>{post.title}</td>
                <td>{post.body}</td>
                
                <td>{post.link}</td>
                <td>{post.comment_count}</td>
                
                
                
            </tr>

        ))

    }

            </table>
 }
    </div>
  )
}
