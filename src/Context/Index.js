import { message } from 'antd'
import React, { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { auth, fireStore } from '../config/firbaseConfig'
import { onAuthStateChanged, signOut } from 'firebase/auth'
import { doc, getDoc, setDoc } from 'firebase/firestore'


export const AuthContext = createContext()
const initialState = { isAuth: false, user: {} }

const AuthProvider = ({ children }) => {

  const [state, setState] = useState(initialState)
  const [teamState, setTeamState] = useState([])
  const [screenLoading, setScreenLoading] = useState(true)


   const readData = useCallback(async (user) => {

    const docSnap = await getDoc(doc(fireStore, "users", user.uid));

    if (docSnap.exists()) {
      setState(s => ({ ...s, isAuth: true, user: docSnap.data() }))
      setScreenLoading(false)
    } else {
      // docSnap.data() will be undefined in this case
      console.log("No such document!");
    }

  }, [],)


   useEffect(() => {
    onAuthStateChanged(auth, (user) => {
      if (user) {
        readData(user)
        // ...
      } else {
        console.log('User Is Signed Out')
        setScreenLoading(false)
      }
    });
  }, [readData])

  // useEffect(() => {

  //   onAuthStateChanged(auth, (user) => {
  //     if (user) {
  //       // User is signed in, see docs for a list of available properties
  //       // https://firebase.google.com/docs/reference/js/auth.user
  //       const uid = user.uid;
  //       setState({isAuth:true})
  //       console.log('uid', uid)
  //       setScreenLoading(false)
  //     } else {
  //       // User is signed out
  //       console.log('User is signed out')
  //       setScreenLoading(false)
  //     }
  //   });

  // }, [])


  const handleLogout = async () => {

    try {
          await setDoc(doc(fireStore, "users", state.user.uid), {status: 'InActive'} , {merge: true})
          
            } catch (e) {
          console.error("Error adding document: ", e);
        }

    signOut(auth).then(() => {
      message.success('Sign-out successful')
      setState({ isAuth: false })
    }).catch((error) => {
      console.error('error', error)
      message.error('Please ReTry')
    });


  }
  return (
    <AuthContext.Provider value={{ ...state, setState, screenLoading, handleLogout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuthContext = () => useContext(AuthContext)

export default AuthProvider