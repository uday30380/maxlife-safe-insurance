import React, { createContext, useContext, useEffect, useState } from 'react';
import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
    updateProfile,
    GoogleAuthProvider,
    signInWithPopup,
    signInWithRedirect,
    getRedirectResult
} from 'firebase/auth';
import { auth, db } from '../services/firebaseConfig';
import { doc, setDoc, getDoc } from 'firebase/firestore';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [currentUser, setCurrentUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const signup = async (email, password, profileData) => {
        try {
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;

            await updateProfile(user, { displayName: profileData.name });

            // Combine base auth data with extended requirements
            const fullProfile = {
                uid: user.uid,
                email,
                ...profileData,
                createdAt: new Date().toISOString(),
                onboardingComplete: true // Integrated into register
            };

            await setDoc(doc(db, "users", user.uid), fullProfile);
            return user;
        } catch (error) {
            throw error;
        }
    };

    const login = (email, password) => {
        return signInWithEmailAndPassword(auth, email, password);
    };

    const googleLogin = async () => {
        const provider = new GoogleAuthProvider();
        try {
            const result = await signInWithPopup(auth, provider);
            const user = result.user;
            const docRef = doc(db, "users", user.uid);
            const docSnap = await getDoc(docRef);
            
            if (!docSnap.exists()) {
                const newProfile = {
                    uid: user.uid,
                    name: user.displayName,
                    email: user.email,
                    createdAt: new Date().toISOString(),
                    onboardingComplete: false
                };
                await setDoc(docRef, newProfile);
                setCurrentUser({ ...user, profileData: newProfile });
            } else {
                setCurrentUser({ ...user, profileData: docSnap.data() });
            }
            return user;
        } catch (error) {
            console.error("Popup login error:", error);
            // Fallback to redirect if popup is blocked
            if (error.code === 'auth/popup-blocked') {
                return signInWithRedirect(auth, provider);
            }
            throw error;
        }
    };

    const logout = () => {
        return signOut(auth);
    };

    useEffect(() => {
        // Handle Redirect Result
        const handleRedirect = async () => {
            try {
                const result = await getRedirectResult(auth);
                if (result) {
                    const user = result.user;
                    const docRef = doc(db, "users", user.uid);
                    const docSnap = await getDoc(docRef);
                    if (!docSnap.exists()) {
                        await setDoc(doc(db, "users", user.uid), {
                            uid: user.uid,
                            name: user.displayName,
                            email: user.email,
                            createdAt: new Date().toISOString(),
                            onboardingComplete: false
                        });
                    }
                }
            } catch (error) {
                console.error("Error handling redirect result:", error);
            }
        };
        handleRedirect();

        const unsubscribe = onAuthStateChanged(auth, async (user) => {
            setLoading(true);
            if (user) {
                try {
                    const docRef = doc(db, "users", user.uid);
                    const docSnap = await getDoc(docRef);
                    if (docSnap.exists()) {
                        const data = docSnap.data();
                        setCurrentUser({ ...user, profileData: data });
                    } else {
                        // If doc doesn't exist yet, we might be in the middle of a redirect handle or first-time popup
                        setCurrentUser(user);
                    }
                } catch (error) {
                    console.error("Error fetching user data:", error);
                    setCurrentUser(user);
                }
            } else {
                setCurrentUser(null);
            }
            setLoading(false);
        });

        return unsubscribe;
    }, []);

    const value = {
        currentUser,
        signup,
        login,
        googleLogin,
        logout,
        loading
    };

    return (
        <AuthContext.Provider value={value}>
            {loading ? (
                <div className="h-screen w-full flex flex-col items-center justify-center bg-white">
                    <div className="w-16 h-16 border-4 border-slate-100 border-t-primary rounded-full animate-spin shadow-lg mb-4"></div>
                    <p className="text-secondary font-bold animate-pulse tracking-widest text-xs uppercase">Restoring Presence...</p>
                </div>
            ) : (
                children
            )}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
