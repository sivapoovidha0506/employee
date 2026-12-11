import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";


const ContactDetails =()=>{
 
    const { id } = useParams();

    console.log(id);

    const [getInput, setGetinput]=useState([]);

    const getData =async()=>{

console.log("http://localhost:3001/contacts/"+id)
        try{

        const response=await fetch(`http://localhost:3001/contacts/${id}`,{

            method:"GET",
            headers:{"Content-Type":"application/json"}

        })
            const data=await response.json();
            setGetinput(data)
            console.log(data)

    }
    catch (error){
        console.log(error)
    }
    
    
    }
 useEffect(() => {
        getData();
    }, []);

    return(
        <>
        <div><h1>Contact Detailes</h1></div>
        
            <p>
                {getInput.name}
            </p>
        
        </>
    )
}
export default ContactDetails