import { useState } from "react"
import { useDispatch } from "react-redux"
import { signUp } from "../features/auth/authSlice";
import { useNavigate } from "react-router-dom";

const SignUpForm = () => {

    const dispatch = useDispatch();
    const navigate = useNavigate()

    const defaultFormData = {
        email: "", password: "", cpassword: ""
    }

    const [formData, setFormData] = useState(defaultFormData)
    const [errors, setErrors] = useState(defaultFormData)
    console.log(errors);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
        setErrors({ ...errors, [e.target.name]: "" })
    }

    const handleErrors = () => {
        const errorList = {}

        if (!formData.email.trim()) errorList.email = "Please enter a valid email"
        if (!formData.password.trim()) errorList.password = "Please enter a valid password"
        if ((formData.cpassword.trim() !== formData.password.trim() || !formData.cpassword.trim())) errorList.cpassword = "Passwords do not match"

        setErrors(errorList)

        return Object.keys(errorList).length === 0
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        const valid = handleErrors()
        if (!valid) return;

        dispatch(signUp({ email: formData.email, password: formData.password }))

        setFormData(defaultFormData)
        setErrors(defaultFormData)
    }

    return (

        <div>
            <h3 className="text-center">Create account</h3>
            <form className="max-w-sm mx-auto" noValidate onSubmit={handleSubmit}>
                <div className="mb-5">
                    <label htmlFor="email" className="block mb-2 text-sm font-medium text-gray-900">Enter your email</label>
                    <input name="email" value={formData.email} onChange={handleChange} type="email" id="email" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5" placeholder="name@flowbite.com" required />
                    {errors.email && <p className="text-sm text-red-500">{errors.email}</p>}
                </div>
                <div className="mb-5">
                    <label htmlFor="password" className="block mb-2 text-sm font-medium text-gray-900">Create password</label>
                    <input value={formData.password} onChange={handleChange} name="password" type="password" id="password" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5" required />
                    {errors.password && <p className="text-sm text-red-500">{errors.password}</p>}
                </div>
                <div className="mb-5">
                    <label htmlFor="cpassword" className="block mb-2 text-sm font-medium text-gray-900">Confirm password</label>
                    <input value={formData.cpassword} onChange={handleChange} name="cpassword" type="password" id="cpassword" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5" required />
                    {errors.cpassword && <p className="text-sm text-red-500">{errors.cpassword}</p>}
                </div>
                <button type="submit" className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center">Submit</button>
            </form>
        </div>

    )
}

export default SignUpForm