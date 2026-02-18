import { useEffect } from "react"
import SignUpForm from "./pages/SignUpForm"
import { auth } from "./config/firebase/firebase.config";
import { onAuthStateChanged } from "firebase/auth";
import { useDispatch, useSelector } from "react-redux";
import { setUser } from "./features/auth/authSlice";
import Navbar from "./components/Navbar";
import { Route, Routes } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import MakeReservation from "./pages/MakeReservation";

const App = () => {

  const dispatch = useDispatch()

  useEffect(() => {
    onAuthStateChanged(auth, (user) => {
      if (user) {
        dispatch(setUser({ uid: user.uid, email: user.email }))
      } else {
        dispatch(setUser(null))
      }
    });
  }, [])

  return (
    <div>
      <Navbar />

      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignUpForm />} />
        <Route path="/make-reservation" element={<MakeReservation />} />
      </Routes>
    </div>
  )
}

export default App