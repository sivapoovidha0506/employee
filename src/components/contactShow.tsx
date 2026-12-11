import { useRef, useCallback, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useDispatch,useSelector } from "react-redux";
import { deleteContact } from "./contacts/contactSlice"
const ContactShow = () => {
    const dispatch = useDispatch();
    const prevRef=useRef();
    const [contactList, setContactList] = useState([]);
    // search
    const [search, setSearch] = useState("")
    const [searchDebounce, setSearchDebounce] = useState("")
    const param = useParams()
    const [currentPage,setCurrentPage]=useState(1);
    
    const {items,error}=useSelector(
        (state)=>state.contacts
    )
   console.log(items);
   

    useEffect(() => {
        const timer = setTimeout(() => {
            setSearchDebounce(search)
        }, 500);
        return () => {
            clearTimeout(timer);
        }
    }, [search]);

   

    // get data
    useEffect(() => {
        // debounce
        const getResponce = async () => {

            try {
                const response = await fetch("http://localhost:3001/contacts", {
                    method: "GET",
                    headers: { "Content-Type": "application/json" },
                    // body:JSON.stringify(contactList),
                });

                const data = await response.json();
                console.log(data)
                setContactList(data); 
                
            }
            catch (error) {
                console.log(error)
            }
        }
        getResponce()
    }, [])


    
                // tablepage

 const recordsPerPage=5;
                
                const indexofLastRecords=currentPage*recordsPerPage;
                console.log(indexofLastRecords);
                
                const indexofFirstRecords=indexofLastRecords-recordsPerPage;
                console.log(indexofFirstRecords);
                const currentRecords=contactList.filter((contact) =>
    contact.name.toLowerCase().includes(searchDebounce.toLowerCase()) || contact.age.includes(search) || contact.place.includes(search)).slice(indexofFirstRecords,indexofLastRecords)
                 console.log(indexofFirstRecords,indexofLastRecords);
    //              const filteredContacts = contactList.filter((contact) =>
    // contact.name.toLowerCase().includes(searchDebounce.toLowerCase()) || contact.age.includes(search) || contact.place.includes(search))
                const totalPages=Math.ceil(contactList.length/recordsPerPage);
               
                const handlePrev=()=>{
                    if(currentPage>1){
                        setCurrentPage(currentPage-1)
                    }
                }
                 const handleNext=()=>{
                    if(currentPage < totalPages){
                        setCurrentPage(currentPage+1)
                    }
                }



    const filteredContacts = contactList.filter((contact) =>
    contact.name.toLowerCase().includes(searchDebounce.toLowerCase()) || contact.age.includes(search) || contact.place.includes(search))
    const [successMessage, setSuccessMessage] = useState("")




    // delete
    const handleDelete = useCallback(async (id:number) => {
        const confirmed = window.confirm("Are you sure delete?")
        if (!confirmed) return;
        setSuccessMessage("Deleted Successfully")
        console.log(!confirmed)
        try {
            await dispatch(deleteContact(id)).unwrap()
            setContactList((prev) =>
                prev.filter((contact) =>
                contact.id !== id))
            setSuccessMessage("Deleted Successfully")
             

            setTimeout(()=>{
                setSuccessMessage("");
            },1000)
           
           
        }
        catch { }
    },[contactList,dispatch])
     
    //  console.log("Trigger", prevRef.current!==0)
    // edit
    const [contacts, setContacts] = useState([])
    const [editID, setEditID] = useState<string | null>(null);
    const [editForm, setEditForm] = useState({
        name: "",
        age: "",
        class: "",
        place: ""
    });

    const handleEdit = (item: any) => {
        setEditID(item.id)
        console.log(item.id)
        setEditForm({
            name: item.name,
            age: item.age,
            class: item.class,
            place: item.place
        })
    }
    const handleChanges = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setEditForm((prev: any) => ({
            ...prev,
            [name]: value
        }))
    }
    const handleSave = async (id: string) => {
        console.log(id)
        try {
            const response = await fetch(`http://localhost:3001/contacts/${id}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(editForm)
                }

            )
            if (!response.ok) {
                throw new Error("update failed")
            }
            const data = await response.json();
            setContactList((prev: any) =>
            prev.map((item: any) =>
            item.id === id ? data : item))
            
            

            setEditID(null)
        }
        catch { }
    }

// table pagination


    return (
        <div>
            <h3>Contact List</h3>
            {successMessage}
            <p><span className="pull-left"><Link to={`http://localhost:5173/contact`}>Add Contact</Link></span></p>
            <br />
            <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)} />
            <table className="table table-bordered">
                <thead>
                    <tr>

                        <th>Name</th>
                        <th>Age</th>
                        <th>Degree/Class</th>
                        <th>Place</th>
                        <th>Delete</th>
                    </tr>
                </thead>
                <tbody>
                    {currentRecords.length > 0 ? (
                        <>
                            {currentRecords?.map((x: any, i: any) => (
                                <tr key={x.id}>
                                    <td>{editID === x.id ? (
                                        <input
                                            name='name'
                                            value={editForm.name}
                                            onChange={handleChanges} />
                                    ) : (
                                        x.name
                                    )}</td>

                                    <td><Link to={`/contact-details/${x.id}`}>{editID === x.id ? (
                                        <input
                                            name='age'
                                            value={editForm.age}
                                            onChange={handleChanges} />
                                    ) : (
                                        x.age
                                    )}</Link></td>
                                    <td>{editID === x.id ? (
                                        <input
                                            name='class'
                                            value={editForm.class}
                                            onChange={handleChanges} />
                                    ) : (
                                        x.class
                                    )}</td>
                                    <td>{editID === x.id ? (
                                        <input
                                            name='place'
                                            value={editForm.place}
                                            onChange={handleChanges} />
                                    ) : (
                                        x.place
                                    )}</td>
                                    <td>{editID === x.id ? (
                                        <>
                                            <button className="btn btn-success" onClick={() => handleSave(x.id)}>Save</button>
                                            <button className="btn btn-primary" onClick={() => setEditID(null)}>Cancel</button>
                                        </>
                                    ) : (<button onClick={() => handleEdit(x)}>Edit</button>)}</td>
                                    <td><button className="btn btn-warning" onClick={() => handleDelete(x.id)}>Delete</button></td>
                                </tr>

                            ))}
                        </>
                    ) : (
                        <tr>
                            <td colSpan={5}>
                                <p>No Data Found</p>
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
            <button onClick={handlePrev}>Prev</button>
            {Array.from(
                {length:totalPages},
                (_,index)=>index+1).map((page)=>(
                    <button key={page} className={`btn ${currentPage===page ? "btn-success": "btn-outline-primary"}`} 
                    onClick={()=>setCurrentPage(page)}> {page}</button>
                ))}
            <button onClick={handleNext}>Next</button>

        </div>
    )
}
export default ContactShow