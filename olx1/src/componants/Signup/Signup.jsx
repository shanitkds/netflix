import React, { useContext, useState } from 'react';

import Logo from '../../../src/olx-logo.png';
import './Signup.css';
import { FirebaseContext } from '../../store/FirebaceContext';
import { useNavigate } from 'react-router-dom';

export default function Signup() {
  const [userName,setUserName]=useState('')
  const [email,setEamil]=useState('')
  const [phone,setPhone]=useState('')
  const [password,setPassword]=useState('')
  const{firebase}=useContext(FirebaseContext)
  const navigate=useNavigate()


  const hadilSubmit=(e)=>{
    e.preventDefault()
   firebase.auth().createUserWithEmailAndPassword(email, password).then((result)=>{
      result.user.updateProfile({ displayName:userName}).then(()=>{
        firebase.firestore().collection('users').add({
          id:result.user.uid,
          username:userName,
          phone:phone,
        }).then(()=>{
          navigate("/login")
        })
      })
      
      
    })
    
  }
  
  return (
    <div>
      <div className="signupParentDiv">
        <img width="200px" height="200px" src={Logo}></img>
        <form onSubmit={hadilSubmit}>
          <label htmlFor="fname">Username</label>
          <br />
          <input
            className="input"
            type="text"
            value={userName}
            onChange={(e)=>setUserName(e.target.value)}
            id="fname"
            name="name"
            defaultValue="John"
          />
          <br />
          <label htmlFor="fname">Email</label>
          <br />
          <input
            className="input"
            type="email"
            value={email}
            onChange={(e)=>setEamil(e.target.value)}
            id="fname"
            name="email"
            defaultValue="John"
          />
          <br />
          <label htmlFor="lname">Phone</label>
          <br />
          <input
            className="input"
            type="number"
            value={phone}
            onChange={(e)=>setPhone(e.target.value)}
            id="lname"
            name="phone"
            defaultValue="Doe"
          />
          <br />
          <label htmlFor="lname">Password</label>
          <br />
          <input
            className="input"
            type="password"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
            id="lname"
            name="password"
            defaultValue="Doe"
          />
          <br />
          <br />
          <button>Signup</button>
        </form>
        <a onClick={()=>(navigate('/login'))}>Login</a>
      </div>
    </div>
  );
}
