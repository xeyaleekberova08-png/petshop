import { Spinner } from "react-bootstrap"
import { useAuth } from "../../context/AuthContext"
import { Navigate } from "react-router-dom"


const ProtectedRoute = ({ children }) => {
    const {user, authLoading} = useAuth()
    if (authLoading) {
        return (
            <Spinner animation="border" variant="warning" />
        )
    }
    if(!user){
        return <Navigate to='/login' replace />
    }
    return children
}

export default ProtectedRoute