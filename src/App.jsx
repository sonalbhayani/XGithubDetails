import { useState } from 'react'
import axios from 'axios';
import { IoLocationOutline } from "react-icons/io5";
import { BsBuildingFill } from "react-icons/bs";
import { RxGithubLogo } from "react-icons/rx";
import { PiGithubLogoDuotone } from "react-icons/pi";


function App() {
  const [userName, setUserName] = useState("");
  const [userDetails,setUserDetails]=useState({});
  const [error,setError]=useState("");
  const [loader,setLoader]=useState(false);
  const handleSubmit=(e)=>{
    
    e.preventDefault();
    setError("");
    setLoader(true);
    if(userName==""){
      setError("Please enter a GitHub username.");
      setLoader(false);
      return false;
    }
    const url=`https://api.github.com/users/${userName}`;
    axios.get(url).then((result)=>{
      console.log(result.data);
      setUserDetails(result.data);
      }).
    catch((err)=>{setError(err.message); setUserDetails({})}).
    finally(()=>{
       setLoader(false);
    }
    )
  }

  return (
   <div className='bg-gray-400 flex flex-col place-items-center justify-center w-full h-[100vh]'>
    <div className='bg-white p-4 rounded place-items-center'>
        <h1 className='text-2xl font-bold m-2'>GitHub User Finder</h1>
        <p className='text-gray-500 m-2'>Search a GitHub username to see profile details</p>
        <div className='flex flex-row gap-3 m-3'>
          <input type="text" name="username" id="username"
          placeholder='octocat'
          className='bg-black text-white rounded p-3 w-full'
          value={userName}
          onChange={(e)=>setUserName(e.target.value)}/>
          <button className='bg-blue-600 p-3 rounded cursor-pointer' 
          disabled={loader}  onClick={(e)=>handleSubmit(e)}>{loader?"loading...":"Serach"}</button>
        </div>
        {error && <div className='bg-red-200 p-3 text-red-600 rounded'>{error}</div>}
         {Object.keys(userDetails).length === 0 ? (
  <div className="text-gray-500 m-2">
    No user yet. Try searching for 'octocat'
  </div>  
) : (
  <div className="flex flex-row gap-2">
    <img
      src={userDetails.avatar_url}
      alt="User avatar"
      className="w-24 h-24 rounded-full mx-auto"
    />
   <div>
    <div className='flex flex-row'>
       <h2 className="font-bold text-2xl mt-2">
        {userDetails.name}
      </h2>
      <p className='text-gray-600 mt-4'>@{userDetails.login}</p>
    </div>
    <div className='flex flex-row gap-2'>
      <button className='bg-gray-400 p-3 rounded'>{userDetails.public_repos} Repos</button>
       <button className='bg-gray-400 p-3 rounded'>{userDetails.followers} Followers</button>
        <button className='bg-gray-400 p-3 rounded'>{userDetails.following} Following</button>
    </div>
    <div className='flex flex-row gap-1 mt-3'>
      <div className='flex flex-row gap-2 place-items-center m-2'><IoLocationOutline /> {userDetails.location}</div>
     <div className='flex flex-row gap-2 place-items-center m-2'><BsBuildingFill /> {userDetails.company}</div>
     <div className='flex flex-row gap-2 place-items-center m-2'><RxGithubLogo  /> <a
      href={userDetails.blog}
      target="_blank"
      rel="noreferrer"
      className="text-blue-600 underline"
    >
     {userDetails.blog}
    </a></div>
     <div className='flex flex-row gap-2 place-items-center m-2'><PiGithubLogoDuotone  /> <a
      href={userDetails.url}
      target="_blank"
      rel="noreferrer"
      className="text-blue-600 underline"
    >
    View GitHub Profile
    </a></div>
     
    </div>
    
   </div>
   

    
  </div>
)}
    </div>
   </div>
  )
}

export default App
