import React from 'react'
import {Routes,Route} from 'react-router-dom'
import Home from './Components/Home'
import Head from './Components/Head'
import AboutUs from './Components/AboutUs'
import Services from './Components/Services'
import ContactUs from './Components/ContactUs'
import Footer from './Components/Footer'
import Login from './Components/Login'
import Signup from './Components/Signup'
import UsersList from './Components/Users/UsersList'
import AddUser from './Components/Users/AddUser'
import EditUser from './Components/Users/EditUser'
import ViewUser from './Components/Users/ViewUser'

export default function App() {
  return (
    <>
    <Routes>
      <Route path = '/' element={<><Head /> <Home /></>}></Route>
      <Route path = '/AboutUs' element={<AboutUs />}></Route>
      <Route path='/Services' element={<Services />}></Route>
      <Route path='/ContactUs' element={<ContactUs />}></Route>
      <Route path='/LogIn' element ={<Login />}></Route>
      <Route path='/signup' element={<Signup />}></Route> 
      
      <Route path='/users' element={<UsersList />}></Route>
      <Route path='/users/add-user' element={<AddUser />}></Route>
      <Route path='/users/edit/:id' element={<EditUser />}></Route>
      <Route path='/users/view/:id'element={<ViewUser />}></Route>
    </Routes>
    
    
    <Footer />
    </>
  )
}

