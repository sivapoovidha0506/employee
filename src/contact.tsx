import { useEffect, useState, useRef, useMemo } from "react";
import { Link } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux";
import { addContact } from "./components/contacts/contactSlice"
function Contact() {
  const lastSubmit=useRef(0)
  const emptyForm = {
    name: "",
    age: "",
    class: "",
    place: ""
  };
  const dispatch = useDispatch();
  const { items, selectedContact, error } = useSelector((state) => state.contacts)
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
 
  return (

    <div className="container-fluid c-f">
      <div className="row">
        <div className="col-md-6">
          <img src="../hero-bg.jpg" className="img-fluid"/>
        </div>
        <div className="col-md-6 p-0">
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
              <select className="form-group" onChange={(e)=>setHideDiv(e.target.value)}>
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
