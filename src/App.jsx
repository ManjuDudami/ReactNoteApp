import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);
  const [editIndex,setEditIndex]=useState(null);

  const addMessage = () => {
    if (message.trim() === '') return;   // prevent empty message
    if(editIndex!=null){
      setMessages(messages.map((msg,index)=>(index==editIndex ? message : msg)));
      setEditIndex(null);

    }else{
 setMessages([...messages, message]);
    }
   
    setMessage(''); // clear input after adding
  }

  useEffect(()=>{
alert("use effect called");
  },[])

  const deleteMessage=(i)=>{
    setMessages(messages.filter((_,index)=> index!=i));
  }
  const updateMessage=(i)=>{
     const newText = prompt("Update message:", messages[i]);
     if(newText!=null){
      setMessages(messages.map((message,index)=>(index==i ? newText : message)));
     }
  }

  const handleEdit=(index)=>{
    setMessage(messages[index]);
    setEditIndex(index);
  }

  return (
    <>
      <h1>Welcome To React</h1>

      <input
        type="text"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <button onClick={addMessage}>Add Message</button>

       
      <ul style={{listStyleType:'none',padding:0}}>
        {
          messages.map((message,index)=>
             <li key={index}> {message} 
             <span style={{margin:"10px"}} onClick={()=>deleteMessage(index)} > Delete{index}
             </span>
              <span style={{margin:"10px"}} onClick={()=>handleEdit(index)} > Update{index}
             </span>
             </li> 
          )
        }
      </ul>
    </>
  )
}

export default App