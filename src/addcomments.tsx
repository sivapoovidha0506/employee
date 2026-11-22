import { useEffect, useState, useRef, useMemo } from "react";
import { Link } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux";
import { addComment } from "./components/contacts/contactSlice"
export default function AddComments() {
  const lastSubmit=useRef(0)
  const emptyForm = {
    remarks: "",
    message: ""
  };
  const dispatch = useDispatch();
  const { items, selectedContact, error } = useSelector((state) => state.comments)
  const [form, setForm] = useState(emptyForm);
  const [page, setPage] = useState("home")
  const [successMessage, setSuccessMessage] = useState("")
  const [users, setUsers]=useState([])
  const [searches, setSearchs]=useState("");
const [loading,setLoading]=useState(false)
const [loadings,setLoadings]=useState(false)
const [suggestion,setSuggestion]=useState([]);

  useEffect(() => {
    const getContacts = async () => {
      try {
        setLoadings(true);

        const response = await fetch("http://localhost:5173/db.json");

        if (!response.ok) {
          throw new Error("API failed");
        }

        const data = await response.json();

        setSuggestion(data.comments || []);
        console.log("API Response:", data.comments);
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
      item.remarks.toLowerCase().includes(searchText)
    );
  }, [suggestion, searches]);




const handleSelect=(product)=>{
  setSearchs(product.remarks)
  setSuccessMessage([])
}
const handleClear=()=>{
  setSearchs("")
  setSuccessMessage("")
}



const handleChange = (event: any) => {
    const { name, value } = event.target

    setForm((prev: any) => ({
      ...prev,
      [name]: value
    }))
    console.log(event.target.value)
  }

  
const addComments = async (e) => {
  e.preventDefault();

  const now = Date.now();
  console.log(now);
  console.log(lastSubmit.current);
  
  

  if (now - lastSubmit.current < 5000) {
    return;
  }

  lastSubmit.current = now;
  setLoading(true);
  try {
  
 
await Promise.all([
      dispatch(addComment(form)).unwrap(),

      new Promise(resolve =>
        setTimeout(resolve, 500)
      )
    ]);
    setForm(emptyForm);

    setSuccessMessage("Comment Added Successfully");

    setPage("Home");

  } catch (error) {
    console.log(error);

  } finally {
    setLoading(false);
  }
};

 
  return (

    <div className="container-fluid c-f">
      <div className="row">
        <div className="col-md-6">
          <img src="../hero-bg.jpg" className="img-fluid"/>
        </div>
        <div className="col-md-6 p-0">
          <h4 className="text-center">Add Comment</h4>
          <form className="form-vertical">
            <div className="form-group">
              
              <input className="search form-control" type="text" placeholder="Search Student Name" value={searches} onChange={(e)=>setSearchs(e.target.value)} />
              
              <div className="pannel">
                {searches && (<button onChange={handleClear}>X</button>)}
              
              {filteredData.length>0 &&(
                <ul>
                  {searches.trim()&& filteredData.map((product)=>(
                    <Link key={product.id} to={`http://localhost:5173/contact-details/${product.remarks}/${product.id}`}>
                      <li key={product.id} 
                    onClick={()=>{
                      setSearchs(product.remarks);
                      setSuggestion([]);
                      }}>
                        {product.remarks}</li></Link>
                  ))}
                </ul>
              )}
              {!loading && searches && suggestion.length===0&&(
                <p>No Data</p>
              )}</div>
            </div>

            <div className="form-group">
              <label>Remark</label>
              <input className="form-control" type="text" name='remarks' value={form.remarks} onChange={handleChange} />
            {/* <ul>
              {searcUser.map((user)=>(
                <li key={user.id}>{user.name}
                </li>
              ))}
            </ul> */}
            </div>

            <div className="form-group">
              <label>Message</label>
              <textarea cols={10} rows={5} className="form-control"  name='message' value={form.message} onChange={handleChange} ></textarea>
            </div> 
            <div className="form-group">
              {/* <input type='submit' className="btn btn-primary"  /> */}
              <button type="submit" disabled={loading} onClick={addComments} className="btn btn-primary">
  {loading ? "Adding Comment..." : "Add Comment"}
</button>
            </div>
            <Link to={`/contact-show`}>Contacts List</Link>
          </form>
        </div>
        {/* <div className="col-md-3"></div> */}
      </div>
    </div>

  )
}
 
