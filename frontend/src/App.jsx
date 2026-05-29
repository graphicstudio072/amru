import { useState, useEffect } from 'react';
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Navbar1 from './Navbar1';
import HeroSection from './HeroSection';
import Card1 from './Card1';
import Card2 from './Card2';
import Footer from './Footer';
import form3 from './form3';
import Login from './Login';
import axios from 'axios';


function App() {

const [complaints, setComplaints] = useState([]);

const[department, setDepartment] = useState("");
const[description, setDescription] = useState("");
const[image, setImage] = useState("");
const[isLoggedIn, setIsLoggedIn] = useState(false);

useEffect(()=>{
  if(isLoggedIn){
    getComplaints();
  }
},[isLoggedIn]);

const addComplaint=async()=>{
  const newComplaint={
    department:department,
    description:description,
    image:image
  }
  await axios.post(
    'http://localhost:3000/complaints',
    newComplaint
  )
  getComplaints()
}
  const getComplaints=async()=>{
    const response=await axios.get(
      'http://localhost:3000/complaints'
    )
    setComplaints(response.data);
  }
  


const deleteComplaint= async (id) =>{
  try {
    await axios.delete(`http://localhost:3000/complaints/${id}`);
    getComplaints();
  } catch (error) {
console.error("Failed to delete complaint:", error);
  }
};

  return (
    isLoggedIn ? 
    <div>
      <Navbar1  setIsLoggedIn={setIsLoggedIn}></Navbar1>
      <HeroSection
      setDepartment={setDepartment}
      setDescription={setDescription}
      setImage={setImage}
      addComplaint={addComplaint}
      ></HeroSection>
      <div className='d-flex justify-content-around mt-5'>
      
      {
        complaints.map((item)=>(
      <Card1 department={item.department}
       description={item.description}
        image={item.image}
        deleteComplaint={()=>deleteComplaint(item._id)} 
        id={item._id}
        ></Card1>
        ))
        }
      
      </div>
    
      <Footer></Footer>
      
    </div>
  :
  <Login setIsLoggedIn={setIsLoggedIn}
  />
  );
}

export default App
