import {Routes,Route, BrowserRouter, Link} from "react-router-dom";
 import Contact from './contact'
 import AddComments  from "./addcomments"
 import ContactShow from './components/contactShow'
 import 'bootstrap/dist/css/bootstrap.min.css'

 import ContactDetails from './components/contactDetails'
const  App=()=> {
   
  return (
   <BrowserRouter>
    <Routes>
      <Route
      path="/contact"
      element={<Contact/>}>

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
      path='/contact-details/:name/:id'
      element={<ContactDetails/>}/>
      <Route/>


      </Routes> 
   </BrowserRouter>
  )
}

export default App
