import React, { use, useState } from 'react'

const Login = () => {

  const [email, setEmail]=useState('')
  const [password, setPassword]=useState('')


  const handleSubmit=async(e)=>{
    e.preventDefault()
    try {
      const response = await fetch('http://localhost:3000/api/admin/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password })
      })
      const data = await response.json()
      if (data.success) {
        localStorage.setItem('token', data.token)
        alert('Login successful!')
        // Redirect to dashboard
        window.location.href = '/admin/dashboard'
      } else {
        alert(data.message || 'Login failed')
      }
    } catch (error) {
      alert('Error: ' + error.message)
    }
  }


  return (
    <div className='flex items-center justify-center min-h-screen'>
      <div className='w-full max-w-md md:max-w-lg p-12 py-10 m-6 min-h-[200px] border border-primary/30
      shadow-xl shadow-primary/15 rounded-lg'>
        <div className='flex flex-col items-center justify-center'>
          <div className='w-full py-6 text-center'>
            <h1 className='text-3xl font bold'>
              <span className='text-primary'>Admin</span> Login</h1>
            <p className='font-light'>Enter your credentials to access the admin panel</p>
          </div>
          <form onSubmit={handleSubmit} className='mt-6 w-full sm:max-w-md text-gray-600'>
            <div className='flex flex-col'>
              <label>Email</label>
              <input onChange={e=> setEmail(e.target.value)} value={email}
              type="email" required placeholder='your email id'
              className='border-b-2 border-gray-300 p-2 outline-none mb-6'/>
            </div>
            <div className='flex flex-col'>
              <label>Password</label>
              <input onChange={e=> setPassword(e.target.value)} value={password}
              type="password" required placeholder='your password'
              className='border-b-2 border-gray-300 p-2 outline-none mb-6'/>
            </div>
            <button type='submit' className='w-full py-3 font-medium bg-primary
            text-white rounded cursor-pointer hover:bg-primary/90
            transition-all'>Login</button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Login