import { useState } from "react";
import { useNavigate } from "react-router-dom"
import { supabase } from "../../supabase/supabaseClient";
import ProductForm from "./ProductForm";

const AddProduct = () => {
    const navigate=useNavigate();
    const [loading,setLoading]=useState(false)
    const [error,setError]=useState('')

    const handleAdd=async (product)=>{
        setError('')
        setLoading(true)
        const {error}=await supabase.from('products').insert(product)
        setLoading(false)

        if(error){
            setError(error.message)
        }else{
            navigate('/dashboard')
        }
    }
  return (
    <div className="container py-5" style={{maxWidth:'700px'}}>
          <h2 className="mb-4">Add product</h2>
          {error && <div className="alert alert-danger">{error}</div>}
         <ProductForm 
         onSubmit={handleAdd}
         loading={loading}
         buttonText='Add product'
          />
    </div>
  )
}

export default AddProduct