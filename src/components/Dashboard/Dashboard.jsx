import React, { useEffect, useState } from 'react'
import { supabase } from '../../supabase/supabaseClient'
import Swal from 'sweetalert2'
import { Link } from 'react-router-dom'
import { Spinner } from 'react-bootstrap'

const Dashboard = () => {
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    useEffect(() => {
        const getProducts = async () => {
            const { data, error } = await supabase
                .from('products')
                .select('*')
                .order('id')
            if (error) setError(error.message)
            else setProducts(data)

            setLoading(false)
        }
        getProducts()
    }, [])
    const handleDelete = async (id) => {
        const result = await Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#ffc800",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        });
        if (!result.isConfirmed) return

        const { error } = await supabase
            .from('products')
            .delete()
            .eq('id', id)

        if (error) {
            setError(error.message)
        } else {
            setProducts(products.filter((p) => p.id !== id))
            Swal.fire({
                title: "Deleted!",
                text: "Your file has been deleted.",
                icon: "success"
            })
        }
    }
    if (loading) {
        return <Spinner animation="border" variant="warning" />
    }
    return (
        <div className="container py-5">
            <div className='d-flex justify-content-between align-items-center mb-4'>
                <h2>Dashboard</h2>
                <Link className="btn btn-warning" to='/dashboard/add' >+Add product</Link>
            </div>

            {error && <div className="alert alert-danger">{error}</div>}

            <div className="table-responsive">
                <table className="table table-hover align-middle">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Image</th>
                            <th>Name</th>
                            <th>Price</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {products.map((product)=>(
                            <tr key={product.id}>
                                <td>{product.id}</td>
                                <td><img src={product.image} style={{width:'50px'}} /></td>
                                <td>{product.name}</td>
                                <td>{product.price}</td>
                                <td>
                                    <Link  className="btn btn-sm btn-outline-dark me-2" to={`/dashboard/edit/${product.id}`}>Edit</Link>
                                   <button  className="btn btn-sm btn-outline-danger" onClick={()=>handleDelete(product.id)}>Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

        </div>
    )
}

export default Dashboard