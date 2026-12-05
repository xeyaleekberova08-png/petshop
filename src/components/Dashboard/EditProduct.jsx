import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom"
import { supabase } from "../../supabase/supabaseClient";
import ProductForm from "./ProductForm";
import { Spinner } from "react-bootstrap";


const EditProduct = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const getProduct = async () => {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('id', id)
        .single()
      if (error) setError(error.message)
      else setProduct(data)
    }
    getProduct()
  }, [id])

  const handleUpdate = async (updateProduct) => {
    setError('')
    setLoading(true)
    const { error } = await supabase
      .from('products')
      .update(updateProduct)
      .eq('id', id)

    setLoading(false)

    if (error) {
      setError(error.message)
    } else {
      navigate('/dashboard')
    }
  }
  return (
    <div className="container py-5" style={{ maxWidth: "700px" }}>
      <h2 className="mb-4">Edit product</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      {product ? (
        <ProductForm
          initialValues={product}
          onSubmit={handleUpdate}
          loading={loading}
          buttonText='Save Changes'
        />
      ) :(
        !error && <Spinner animation="border" variant="warning" />
      )}
    </div>
  )
}

export default EditProduct