import { createAsyncThunk,createSlice } from "@reduxjs/toolkit";
const API_URL="http://localhost:3001/contacts"
const API_URL_COMMENTS="http://localhost:3001/comments"

// comments
export const addComment=createAsyncThunk("comments/addComments",
    async (comments, {rejectWithValue})=>{
        try{
            const response=await fetch(API_URL_COMMENTS,{
                method:"POST",
                header:{
                    "Content-Type":"application/json"
                },
                body:JSON.stringify(comments),
            });
            if(!response.ok){
                throw new Error("Failed to add comments");
            }
        }
        catch(error){
            return rejectWithValue(error.message)
        }
    }
);

export const addContact=createAsyncThunk("contacts/addContact",
    async (contact, {rejectWithValue})=>{
        try{
            const response=await fetch(API_URL,{
                method:"POST",
                header:{
                    "Content-Type":"application/json"
                },
                body:JSON.stringify(contact),
            });
            if(!response.ok){
                throw new Error("Failed to add contact");
            }
        }
        catch(error){
            return rejectWithValue(error.message)
        }
    }
);

export const deleteContact=createAsyncThunk(
    "contacts/deleteContact",
    async(id,{ rejectWithValue})=>{
        try{
            const response=await fetch(`${API_URL}/${id}`,{
                method:"DELETE"
            })
            if(!response.ok){
                throw new("Failed to delete contact")
            }
            return id;
        }
        catch (error){
            return rejectWithValue(error.message)
        }
    }

)
const contactSlice=createSlice({
    name:"contacts",
    initialState:{
        items:[],
        selectedContact:null,
        loading:false,
        error:null
    },
    reducers:{
        clearSelectedContact(state){
            state.selectedContact=null;
        },
        clearError(state){
            state.error=null;
        }
    },
    extraReducers:(builder)=>{
        builder
        // add comments
        
        .addCase(addComment.pending, (state)=>{
            state.loading=true;
            state.error=null;
        })
        .addCase(addComment.fulfilled, (state,action)=>{
            state.loading=false;
            state.items.push(action.payload);
        })
        .addCase(addComment.rejected, (state,action)=>{
            state.loading=false;
            state.error=action.payload||action.error.message;
        })
        
        .addCase(addContact.pending, (state)=>{
            state.loading=true;
            state.error=null;
        })
        .addCase(addContact.fulfilled, (state,action)=>{
            state.loading=false;
            state.items.push(action.payload);
        })
        .addCase(addContact.rejected, (state,action)=>{
            state.loading=false;
            state.error=action.payload||action.error.message;
        })
        //Delete
        .addCase(deleteContact.pending,(state)=>{
            state.loading=true;
            state.error=null;
        })
        .addCase(deleteContact.fulfilled, (state, action)=>{
            state.loading=false;
            state.items=state.items.filter(
                (contact)=>String(contact.id)!==String(state.payload)

            );
            if(state.selectedContact && String (state.selectedContact.id)!==String (action.payload)){
                state.selectedContact=null;
            };
        })
        .addCase(deleteContact.rejected, (state,action)=>{
            state.loading=true;
            state.error=action.payload || action.error.message
        })
    }
})
export const {clearSelectedContact,clearError} =contactSlice.actions;
export default contactSlice.reducer;