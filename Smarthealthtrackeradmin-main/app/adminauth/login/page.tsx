"use client"
import React from 'react'
import { useState } from 'react';
import '../auth.css'
import { ToastContainer, toast } from 'react-toastify';

const SigninPage = () => {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSignup = async () => {
    try{
      const response = await fetch(process.env.NEXT_PUBLIC_BACKEND_API + '/admin/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
        credentials: 'include',
      });
       
      if(response.ok) {
      const data = await response.json();
        console.log("Admin logged in successfully:", data);
        toast.success("Admin logged in successfully!");
        window.location.href = '/page/addWorkout';
      } else {
        console.error("Admin login failed:", response.statusText);
        toast.error("Admin login failed!");
      }
    } 
    catch (error) {
      toast.error("An error occurred during login.");
      console.error("An error occurred during login", error);
      
    }
  }

  return (
    <div className = 'formpage'>
      <input
        type="email"
        placeholder='Email'
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="password"
        placeholder='Password'
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button onClick={handleSignup}>Login</button>

    </div>
  )
}

export default SigninPage