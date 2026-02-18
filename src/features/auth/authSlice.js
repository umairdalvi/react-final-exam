import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { auth } from "../../config/firebase/firebase.config";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from "firebase/auth";

const initialState = {
    user: null,
    error: null,
    isLoading: null
}

export const signUp = createAsyncThunk("auth/signUp", async ({ email, password }) => {
    try {
        const userCred = await createUserWithEmailAndPassword(auth, email, password)
        return { uid: userCred.user.uid, email: userCred.user.email }
    } catch (error) {
        return error
    }
})

export const signIn = createAsyncThunk("auth/signIn", async ({ email, password }) => {
    try {
        const userCred = await signInWithEmailAndPassword(auth, email, password)
        return { uid: userCred.user.uid, email: userCred.user.email }
    } catch (error) {
        return error
    }
})

export const logout = createAsyncThunk("auth/logout", async ({ email, password }) => {
    try {
        await signOut(auth)
    } catch (error) {
        return error
    }
})

export const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        setUser: (state, action) => {
            state.user = action.payload
            console.log(state.user);
        }
    },
    extraReducers: (builder) => { }
})


export const { setUser } = authSlice.actions
export default authSlice.reducer