// // import React, { useEffect, useState } from "react";
// // import { createContext } from "react";
// // import app from "../Firebase/firebase.config";
// // import {
// //   createUserWithEmailAndPassword,
// //   getAuth,
// //   onAuthStateChanged,
// //   signInWithEmailAndPassword,
// //   signOut,
// // } from "firebase/auth";
// // export const AuthContext = createContext();
// // const auth = getAuth(app);

// // const createUser = (email, password) => {
// //   return createUserWithEmailAndPassword(auth, email, password);
// //   setLoading(true)
// // };
// // const signIn = (email,password)=>{
// //   return  signInWithEmailAndPassword(auth,email,password);
// // }
// // const logOut = ()=>{
// //     return signOut(auth);

// // }

// // const AuthProvider = ({ children }) => {
// //   const [user, setUser] = useState(null);
// //   const [loading,setLoading] = useState(true)
// //   console.log(user);

// // useEffect(() => {
// //   const unSubscribe = onAuthStateChanged(auth, (currentUser) => {
// //     setUser(currentUser);
// //     setLoading(false)
// //   });

// //   return () => {
// //     unSubscribe();
// //   };
// // }, []);

// //   const authData = {
// //     user,
// //     setUser,
// //     createUser,
// //     logOut,
// //     signIn,
// //     loading,
// //     setLoading,
// //   };
// //   return <AuthContext value={authData}>{children}</AuthContext>;
// // };

// // export default AuthProvider;

// import React, { createContext, useEffect, useState } from "react";
// import app from "../Firebase/firebase.config";
// export const AuthContext = createContext();
// import {
//   createUserWithEmailAndPassword,
//   getAuth,
//   onAuthStateChanged,
//   signInWithEmailAndPassword,
//   signOut,
//   updateProfile,
// } from "firebase/auth";

// const auth = getAuth(app);
// const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);

//   console.log(loading, user);

//   const createUser = (email, password) => {
//     setLoading(true);
//     return createUserWithEmailAndPassword(auth, email, password);
//   };

//   const signIn = (email, password) => {
//     setLoading(true);
//     return signInWithEmailAndPassword(auth, email, password);
//   };

//   const updateUser = (updatedData) => {
//     return updateProfile(auth.currentUser, updatedData);
//   };

//   const logOut = () => {
//     return signOut(auth);
//   };

//   useEffect(() => {
//     const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
//       setUser(currentUser);
//       setLoading(false);
//     });
//     return () => {
//       unsubscribe();
//     };
//   }, []);

//   const authData = {
//     user,
//     setUser,
//     createUser,
//     logOut,
//     signIn,
//     loading,
//     setLoading,
//     updateUser,
//   };
//   return <AuthContext value={authData}>{children}</AuthContext>;
// };

// export default AuthProvider;


import React, { createContext, useEffect, useState } from 'react';
import { 
  createUserWithEmailAndPassword, 
  getAuth, 
  onAuthStateChanged, 
  signInWithEmailAndPassword, 
  signOut, 
  updateProfile 
} from "firebase/auth";
import app from '../Firebase/firebase.config';

export const AuthContext = createContext(null);

const auth = getAuth(app);

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // create user
  const createUser = (email, password) => {
    setLoading(true);
    return createUserWithEmailAndPassword(auth, email, password);
  };

  // sign in
  const signIn = (email, password) => {
    setLoading(true);
    return signInWithEmailAndPassword(auth, email, password);
  };

  // update user
  const updateUser = (updatedData) => {
    return updateProfile(auth.currentUser, updatedData);
  };

  // log out
  const logOut = () => {
    return signOut(auth);
  };

  // observe auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return () => unsubscribe(); // ✅ Cleanup
  }, []);

  // Provide data to context
  const authData = {
    auth, 
    user,
    setUser,
    createUser,
    logOut,
    signIn,
    loading,
    setLoading,
    updateUser,
  };

  return (
    <AuthContext.Provider value={authData}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;

