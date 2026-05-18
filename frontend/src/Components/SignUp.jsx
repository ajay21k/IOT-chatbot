import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import {
    createUserWithEmailAndPassword
} from 'firebase/auth'

import { auth } from '../firebase'

const Signup = () => {

    const navigate = useNavigate()

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const [loading, setLoading] = useState(false)

    const handleSignup = async () => {

        if (!email || !password) {
            alert("Fill all fields")
            return
        }

        try {

            setLoading(true)

            await createUserWithEmailAndPassword(
                auth,
                email,
                password
            )

            alert("Signup Successful")

            navigate("/")

        }
        catch (err) {
            console.log(err)
            alert("Signup Failed")
            alert(err.message)
        }
        finally {
            setLoading(false)
        }
    }

    return (

        <div style={styles.page}>

            <div style={styles.card}>

                <h1 style={styles.title}>
                    Create Account
                </h1>

                <p style={styles.subtitle}>
                    Signup to continue
                </p>

                <input
                    type='email'
                    placeholder='Email'
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={styles.input}
                />

                <input
                    type='password'
                    placeholder='Password'
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    style={styles.input}
                />

                <button
                    onClick={handleSignup}
                    style={styles.button}
                >
                    {
                        loading
                            ? "Loading..."
                            : "Signup"
                    }
                </button>

                <p style={styles.text}>
                    Already have an account?

                    <Link
                        to="/"
                        style={styles.link}
                    >
                        Login
                    </Link>
                </p>

            </div>

        </div>
    )
}

const styles = {

    page: {
        height: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        background:
            'linear-gradient(135deg,#020617,#111827)',
        overflow: 'hidden'
    },

    card: {
        width: '400px',
        padding: '40px',
        borderRadius: '30px',
        background: 'rgba(255,255,255,0.08)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(255,255,255,0.1)',
        display: 'flex',
        flexDirection: 'column',
        gap: '20px'
    },

    title: {
        color: 'white',
        margin: 0,
        fontSize: '36px'
    },

    subtitle: {
        color: '#94a3b8',
        marginTop: '-10px'
    },

    input: {
        height: '58px',
        borderRadius: '18px',
        border: '1px solid rgba(255,255,255,0.1)',
        background: 'rgba(255,255,255,0.06)',
        color: 'white',
        padding: '0 18px',
        outline: 'none',
        fontSize: '15px'
    },

    button: {
        height: '58px',
        border: 'none',
        borderRadius: '18px',
        background:
            'linear-gradient(135deg,#2563eb,#06b6d4)',
        color: 'white',
        cursor: 'pointer',
        fontSize: '16px',
        fontWeight: '600'
    },

    text: {
        color: '#cbd5e1',
        textAlign: 'center'
    },

    link: {
        marginLeft: '8px',
        color: '#38bdf8',
        textDecoration: 'none'
    }
}

export default Signup