import { useEffect, useState, useRef, useMemo } from "react";
import { Link } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux";
import { addContact } from "./components/contacts/contactSlice"
import { useAuth } from "./context/AuthContext";
import { useNavigate } from "react-router-dom";
function Contact() {
  const lastSubmit=useRef(0)
  const emptyForm = {
    name: "",
    age: "",
    class: "",
    place: "",
    user:""
  };
   const { logout } = useAuth();
  const navigate = useNavigate();
  const dispatch = useDispatch();
   const { items, error } = useSelector(
    (state) => state.contacts
  );
  console.log(items)
 
  const [form, setForm] = useState(emptyForm);
  const [page, setPage] = useState("home")
  const [successMessage, setSuccessMessage] = useState("")
  const [users, setUsers]=useState([])
  const [searches, setSearchs]=useState("");
const [loading,setLoading]=useState(false)
const [loadings,setLoadings]=useState(false)
const [suggestion,setSuggestion]=useState([]);



// useEffect(()=>{
//   if(!searches.trim()){
//     setSuggestion([]);
//   }
//     const timer=setTimeout(async()=>{
//       try{
//         setLoadings(true)
//        const response = await fetch(`http://localhost:5173/db.json?name=${encodeURIComponent(searches)}`)

//                 const data = await response.json();
//                 console.log(data)
                
//                 const filteredData=data.contacts.filter((item)=>
//                 item.name.toLowerCase().includes(searches.toLowerCase()))
//                 setSuggestion(filteredData||[])
//                 console.log(filteredData)
//       }
//       catch(error){
//         console.log(error)
//         setSuggestion([])
//       }
//       finally{
//         setLoadings(false)
//       }
//   },1000)
//  return () =>clearTimeout(timer)    
// },[searches])


  useEffect(() => {
    const getContacts = async () => {
      try {
        setLoadings(true);

        const response = await fetch("http://localhost:5173/db.json");

        if (!response.ok) {
          throw new Error("API failed");
        }

        const data = await response.json();

        setSuggestion(data.contacts || []);
        console.log("API Response:", data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoadings(false);
      }
    };

    getContacts();
  }, []);

  // 2. Filter instantly using useMemo
  const filteredData = useMemo(() => {
    console.log("Filtering...");

    const searchText = searches.trim().toLowerCase();

    if (!searchText) return [];

    return suggestion.filter((item) =>
      item.name.toLowerCase().includes(searchText)
    );
  }, [suggestion, searches]);




const handleSelect=(product)=>{
  setSearchs(product.name)
  setSuccessMessage([])
}
const handleClear=()=>{
  setSearchs("")
  setSuccessMessage("")
}


// useEffect(()=>{
//   // if(!searches.trim()){
//   //   setSuggestion([]);
//   // }
//   const result=users.filter((user)=>user.name.toLowerCase().includes(searches.trim().toLowerCase()));
//   setSuggestion(result)
//   console.log(result)
// },[searches,users])


const handleChange = (event: any) => {
    const { name, value } = event.target
    setHideDiv(event.target.value)
    setForm((prev: any) => ({
      ...prev,
      [name]: value
    }))
    console.log(event.target.value)
  }

  
const addContacts = async (e) => {
  e.preventDefault();

  const now = Date.now();

  if (now - lastSubmit.current < 5000) {
    return;
  }

  lastSubmit.current = now;
  setLoading(true);
  try {
  
 
await Promise.all([
      dispatch(addContact(form)).unwrap(),

      new Promise(resolve =>
        setTimeout(resolve, 4000)
      )
    ]);
    setForm(emptyForm);

   setSuccessMessage("Contact Added Successfully");

setTimeout(() => {
  setSuccessMessage("");
}, 3000);

    setPage("Home");

  } catch (error) {
    console.log(error);

  } finally {
    setLoading(false);
  }
};
const [hideDiv, setHideDiv]=useState("")





  const handleLogout = () => {
    logout();
    navigate("/", { replace: true });
  };



  return (

    <div className="container-fluid c-f">
      <div className="row">
        <div className="col-md-6">
          <img src="../hero-bg.jpg" className="img-fluid"/>
        </div>
        <div className="col-md-6 p-0">
           {/* Top Header */}
      <div className="d-flex justify-content-between align-items-center p-3 border-bottom">

        <h4>Contact Dashboard</h4>

        <button
          className="btn btn-danger"
          onClick={handleLogout}
        >
          Logout
        </button>

      </div>
          <h4 className="text-center">Add Student</h4>
          <form className="form-vertical">
            <div className="form-group">
              
              <input className="search form-control" type="text" placeholder="Search Student Name" value={searches} onChange={(e)=>setSearchs(e.target.value)} />
              
              <div className="pannel">
                {searches && (<button onChange={handleClear}>X</button>)}
              
              {filteredData.length>0 &&(
                <ul>
                  {searches.trim()&& filteredData.map((product)=>(
                    <Link to={`http://localhost:5173/contact-details/${product.name}/${product.id}`}><li key={product.id} 
                    onClick={()=>{
                      setSearchs(product.name);
                      setSuggestion([]);
                      }}>
                        {product.name}</li></Link>
                  ))}
                </ul>
              )}
              {!loading && searches && suggestion.length===0&&(
                <p>No Data</p>
              )}</div>
            </div>

            <div className="form-group">
              <label>Name</label>
              <input className="form-control" type="text" name='name' value={form.name} onChange={handleChange} />
            {/* <ul>
              {searcUser.map((user)=>(
                <li key={user.id}>{user.name}
                </li>
              ))}
            </ul> */}
            </div>

            <div className="form-group">
              <label>Age</label>
              <input className="form-control" type="text" name='age' value={form.age} onChange={handleChange} />
            </div>
      {hideDiv==="30" ? (
          <></>
      ):(  <div className="form-group">
              <label>Class/Degree</label>
              <input className="form-control" type="text" name='class' value={form.class} onChange={handleChange} />
            </div>
          )}
            <div className="form-group">
              <label>Place</label>
              <input className="form-control" type="text" name='place' value={form.place} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>hide</label>
              <select className="form-group" name="user"  value={form.user} onChange={handleChange}>
                {/* <select className="form-group" name="user"  value={form.user} onChange={(e)=>setHideDiv(e.target.value)}> */}
                <option>Select User</option>
                <option value="Siva">Siva</option>
                <option value="Poovidha">Poovidha</option>
              </select>
            </div>
            
            <div className="form-group">
              {/* <input type='submit' className="btn btn-primary"  /> */}
              <button type="submit" disabled={loading} onClick={addContacts} className="btn btn-primary">
  {loading ? "Adding..." : "Add Contact"}
</button>
            </div>
            <Link to={`/contact-show`}>Contacts List</Link>
          </form>
        </div>
        {successMessage && (
  <div className="alert alert-success">
    {successMessage}
  </div>
)}
      </div>
    </div>

  )
}
export default Contact

// import { useState } from "react";

// const Contact = () => {

//   const [form, setForm] = useState({
//     name: "",
//     age: "",
//     mobile: "",
//     address: ""
//   });

//   const [errors, setErrors] = useState({});

//   // Handle input changes and validate automatically
//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     // Update form values
//     setForm((prevForm) => ({
//       ...prevForm,
//       [name]: value
//     }));

//     // Validate individual fields
//     setErrors((prevErrors) => {

//       const newErrors = { ...prevErrors };

//       if (name === "name") {
//         newErrors.name = value.trim()
//           ? ""
//           : "Name is required";
//       }

//       if (name === "age") {
//         newErrors.age =
//           value && Number(value) > 0
//             ? ""
//             : "Enter a valid age";
//       }

//       if (name === "mobile") {
//         newErrors.mobile =
//           /^[0-9]{10}$/.test(value)
//             ? ""
//             : "Enter a valid 10-digit mobile number";
//       }

//       if (name === "address") {
//         newErrors.address = value.trim()
//           ? ""
//           : "Address is required";
//       }

//       return newErrors;
//     });
//   };

//   // Form validation
//   const validate = () => {
//     let newErrors = {};

//     if (!form.name.trim()) {
//       newErrors.name = "Name is required";
//     }

//     if (!form.age || Number(form.age) <= 0) {
//       newErrors.age = "Enter a valid age";
//     }

//     if (!/^[0-9]{10}$/.test(form.mobile)) {
//       newErrors.mobile = "Enter a valid 10-digit mobile number";
//     }

//     if (!form.address.trim()) {
//       newErrors.address = "Address is required";
//     }

//     setErrors(newErrors);

//     return Object.keys(newErrors).length === 0;
//   };

//   // Submit form
//   const handleSubmit = (e) => {
//     e.preventDefault();

//     if (validate()) {

//       console.log("Form Data:", form);

//       alert("Form Submitted Successfully!");

//       setForm({
//         name: "",
//         age: "",
//         mobile: "",
//         address: ""
//       });

//       setErrors({});
//     }
//   };

//   // Reset form
//   const handleReset = () => {
//     setForm({
//       name: "",
//       age: "",
//       mobile: "",
//       address: ""
//     });

//     setErrors({});
//   };

//   return (
//     <div className="container mt-5">

//       <h2>User Registration Form</h2>

//       <form onSubmit={handleSubmit}>

//         {/* Name */}
//         <div className="form-group mb-3">
//           <label>Name</label>

//           <input
//             type="text"
//             name="name"
//             className="form-control"
//             placeholder="Enter Name"
//             value={form.name}
//             onChange={handleChange}
//           />

//           <small className="text-danger">
//             {errors.name}
//           </small>
//         </div>

//         {/* Age */}
//         <div className="form-group mb-3">
//           <label>Age</label>

//           <input
//             type="number"
//             name="age"
//             className="form-control"
//             placeholder="Enter Age"
//             value={form.age}
//             onChange={handleChange}
//           />

//           <small className="text-danger">
//             {errors.age}
//           </small>
//         </div>

//         {/* Mobile */}
//         <div className="form-group mb-3">
//           <label>Mobile Number</label>

//           <input
//             type="tel"
//             name="mobile"
//             className="form-control"
//             placeholder="Enter Mobile Number"
//             value={form.mobile}
//             onChange={handleChange}
//           />

//           <small className="text-danger">
//             {errors.mobile}
//           </small>
//         </div>

//         {/* Address */}
//         <div className="form-group mb-3">
//           <label>Address</label>

//           <textarea
//             name="address"
//             className="form-control"
//             placeholder="Enter Address"
//             value={form.address}
//             onChange={handleChange}
//           />

//           <small className="text-danger">
//             {errors.address}
//           </small>
//         </div>

//         {/* Buttons */}
//         <button
//           type="submit"
//           className="btn btn-primary"
//         >
//           Submit
//         </button>

//         <button
//           type="button"
//           className="btn btn-secondary ml-2"
//           onClick={handleReset}
//         >
//           Reset
//         </button>

//       </form>

//     </div>
//   );
// };

// export default Contact;
