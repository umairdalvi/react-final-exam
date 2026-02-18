import { useEffect } from "react"
import { useSelector } from "react-redux"

const ProtectedRoute = ({ component }) => {

    const getUser = () => {
        const { uid } = useSelector(state => state.user.uid)
        return uid
    }

    useEffect(() => {
        const uid = getUser()
        if (!uid) return
    }, [uid])

    return component
}

export default ProtectedRoute