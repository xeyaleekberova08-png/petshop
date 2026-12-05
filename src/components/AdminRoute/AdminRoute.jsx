import { Spinner } from "react-bootstrap"
import { useAuth } from "../../context/AuthContext"
import { Navigate } from "react-router-dom"


const AdminRoute = ({children}) => {
    const {user,authLoading}=useAuth()
    if(authLoading){
        return <Spinner animation="border" variant="warning" />
    }
    if(!user){
        return <Navigate to='/login' replace />
    }
    if(user.email !== import.meta.env.VITE_ADMIN_EMAIL){
        return <Navigate to='/' replace />
    }
  return children
}

export default AdminRoute