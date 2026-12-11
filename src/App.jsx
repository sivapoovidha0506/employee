import {Routes,Route, BrowserRouter, Link} from "react-router-dom";
 import Contact from './contact'
 import AddComments  from "./addcomments"
 import ContactShow from './components/contactShow'
 import 'bootstrap/dist/css/bootstrap.min.css'
import { useAuth } from "./context/AuthContext";
import Login from "./page/Login"
import Home from "./page/Home";
 import ContactDetails from './components/contactDetails'
const  App=()=> {
    const { isAuthenticated } = useAuth();

  
  if (!isAuthenticated) {
    return <Login />;
  }
  // return <Home />;
  return (
    
    <Routes>
      <Route
      path="/contact"
      element={<Contact/>}>

      </Route>
 
      <Route
      path="/login"
      element={<Login/>}>

      </Route>


      <Route
      path='/contact-show'
      element={<ContactShow/>}>

      </Route>
      <Route
      path="comment/add-comment"
      element={<AddComments/>}>

      </Route>

      <Route      
      path='/contact-details/:id'
      element={<ContactDetails/>}/>
      <Route/>


      </Routes> 
 
  )
}

export default App
