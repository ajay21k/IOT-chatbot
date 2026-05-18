import React, { useEffect, useState } from 'react'
import { Send, Bot, Sparkles, Copy } from 'lucide-react'

const Home = () => {

    const [input, setInput] = useState("")
    const [payload, setPayload] = useState(null)
    const [loading, setLoading] = useState(false)

    // Chat History
    const [messages, setMessages] = useState([])

    useEffect(() => {

        const api = async () => {

            if (!payload) return

            setLoading(true)

            try {

                const res = await fetch(
                    "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=AIzaSyCPJ2Vq1ahqFEzhYa7yatYKCpQW8QS55aU",
                    {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify({
                            contents: payload
                        })
                    }
                )

                const data = await res.json()

                const aiText =
                    data.candidates[0].content.parts[0].text

                // Add assistant message
                setMessages((prev) => [
                    ...prev,
                    {
                        role: "assistant",
                        text: aiText
                    }
                ])

            }
            catch (err) {
                console.log(err)

                setMessages((prev) => [
                    ...prev,
                    {
                        role: "assistant",
                        text: "Something went wrong"
                    }
                ])
            }
            finally {
                setLoading(false)
            }
        }

        api()

    }, [payload])


    const handleSubmit = () => {

        if (!input.trim()) return

        // Add user message
        setMessages((prev) => [
            ...prev,
            {
                role: "user",
                text: input
            }
        ])

        let prompt = `
        You are a chatbot for IoT related modules.
        Give short responses.
        If user asks code, give only code.
        `

        prompt += input

        const contents = [
            {
                parts: [
                    {
                        text: prompt
                    }
                ]
            }
        ]

        setPayload(contents)
        setInput("")
    }


    return (

        <div style={styles.page}>

            <div style={styles.blur1}></div>
            <div style={styles.blur2}></div>

            <div style={styles.card}>

                {/* Header */}
                <div style={styles.header}>

                    <div style={styles.logoBox}>
                        <Bot color='white' size={34} />
                    </div>

                    <div>
                        <h1 style={styles.title}>
                            IoT AI Assistant
                        </h1>

                        <p style={styles.subtitle}>
                            Professional Gemini powered assistant
                        </p>
                    </div>

                </div>


                {/* Chat Area */}
                <div
                    style={{
                        position: 'relative',
                        flex: 1,
                        minHeight: 0,
                        display: 'flex',
                        flexDirection: 'column'
                    }}
                >

                    <div style={styles.responseBox}>

                        {
                            messages.length === 0 ? (

                                <div style={styles.placeholder}>
                                    Ask anything about IoT modules...
                                </div>

                            ) : (

                                messages.map((msg, index) => (

                                    <div
                                        key={index}
                                        style={{
                                            display: 'flex',
                                            justifyContent:
                                                msg.role === 'user'
                                                    ? 'flex-end'
                                                    : 'flex-start',
                                            marginBottom: '18px'
                                        }}
                                    >

                                        <div
                                            style={{
                                                position: 'relative',
                                                maxWidth: '75%',

                                                padding:
                                                    msg.role === 'assistant'
                                                        ? '16px 18px 50px 18px'
                                                        : '16px 18px',

                                                borderRadius: '22px',

                                                background:
                                                    msg.role === 'user'
                                                        ? 'linear-gradient(135deg,#2563eb,#06b6d4)'
                                                        : 'rgba(255,255,255,0.08)',

                                                color: 'white',
                                                lineHeight: '1.7',
                                                fontSize: '15px',
                                                whiteSpace: 'pre-wrap',
                                                wordBreak: 'break-word',

                                                border:
                                                    msg.role === 'assistant'
                                                        ? '1px solid rgba(255,255,255,0.08)'
                                                        : 'none'
                                            }}
                                        >

                                            {msg.text}

                                            {
                                                msg.role === "assistant" && (
                                                    <button
                                                        onClick={() =>
                                                            navigator.clipboard.writeText(msg.text)
                                                        }
                                                        style={{
                                                            position: 'absolute',
                                                            bottom: '10px',
                                                            right: '10px',
                                                            width: '32px',
                                                            height: '32px',
                                                            border: 'none',
                                                            borderRadius: '10px',
                                                            background: 'rgba(255,255,255,0.08)',
                                                            color: 'white',
                                                            cursor: 'pointer',
                                                            display: 'flex',
                                                            justifyContent: 'center',
                                                            alignItems: 'center',
                                                            backdropFilter: 'blur(10px)'
                                                        }}
                                                    >
                                                        <Copy size={16} />
                                                    </button>
                                                )
                                            }

                                        </div>

                                    </div>

                                ))
                            )
                        }

                        {
                            loading && (
                                <div style={styles.loadingContainer}>
                                    <Sparkles color='#67e8f9' />

                                    <span style={styles.loadingText}>
                                        Generating response...
                                    </span>
                                </div>
                            )
                        }

                    </div>

                </div>


                {/* Input */}
                <div style={styles.inputContainer}>

                    <input
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) =>
                            e.key === 'Enter' && handleSubmit()
                        }
                        placeholder='Ask about Arduino, ESP32, sensors...'
                        style={styles.input}
                    />

                    <button
                        onClick={handleSubmit}
                        style={styles.button}
                    >
                        <Send color='white' size={22} />
                    </button>

                </div>

            </div>

        </div>
    )
}


const styles = {

    page: {
        height: '100vh',
        width: '100vw',
        margin: 0,
        padding: 0,
        overflow: 'hidden',
        background: 'linear-gradient(135deg, #020617, #0f172a, #111827)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative',
        fontFamily: 'Inter, sans-serif',
        boxSizing: 'border-box'
    },

    blur1: {
        position: 'absolute',
        width: '400px',
        height: '400px',
        background: '#06b6d4',
        filter: 'blur(140px)',
        opacity: 0.25,
        top: '-100px',
        left: '-100px'
    },

    blur2: {
        position: 'absolute',
        width: '400px',
        height: '400px',
        background: '#8b5cf6',
        filter: 'blur(140px)',
        opacity: 0.25,
        bottom: '-100px',
        right: '-100px'
    },

    card: {
        width: '92vw',
        height: '92vh',
        maxWidth: '1400px',
        background: 'rgba(255,255,255,0.08)',
        border: '1px solid rgba(255,255,255,0.1)',
        backdropFilter: 'blur(18px)',
        borderRadius: '32px',
        padding: '28px',
        boxShadow: '0 8px 40px rgba(0,0,0,0.4)',
        position: 'relative',
        zIndex: 10,
        boxSizing: 'border-box',
        overflow: 'hidden',

        display: 'flex',
        flexDirection: 'column'
    },

    header: {
        display: 'flex',
        alignItems: 'center',
        gap: '18px',
        marginBottom: '30px'
    },

    logoBox: {
        width: '70px',
        height: '70px',
        borderRadius: '22px',
        background: 'linear-gradient(135deg,#06b6d4,#2563eb)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        boxShadow: '0 6px 20px rgba(37,99,235,0.4)'
    },

    title: {
        color: 'white',
        fontSize: '42px',
        margin: 0,
        fontWeight: '700'
    },

    subtitle: {
        color: '#cbd5e1',
        marginTop: '8px',
        fontSize: '16px'
    },

    responseBox: {
        flex: 1,
        minHeight: 0,
        height: '100%',
        background: 'rgba(255,255,255,0.05)',
        borderRadius: '24px',
        padding: '25px',
        border: '1px solid rgba(255,255,255,0.08)',
        color: 'white',
        overflowY: 'auto',
        overflowX: 'hidden',
        boxSizing: 'border-box'
    },

    placeholder: {
        color: '#94a3b8',
        fontSize: '18px'
    },

    loadingContainer: {
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        marginTop: '10px'
    },

    loadingText: {
        color: '#67e8f9',
        fontSize: '18px'
    },

    inputContainer: {
        marginTop: '20px',
        display: 'flex',
        gap: '15px',
        alignItems: 'center'
    },

    input: {
        flex: 1,
        height: '72px',
        padding: '0 24px',
        borderRadius: '20px',
        border: '1px solid rgba(255,255,255,0.15)',
        background: 'rgba(255,255,255,0.08)',
        color: 'white',
        outline: 'none',
        fontSize: '17px',
        backdropFilter: 'blur(10px)'
    },

    button: {
        width: '72px',
        height: '72px',
        minWidth: '72px',
        border: 'none',
        borderRadius: '20px',
        background: 'linear-gradient(135deg,#06b6d4,#2563eb)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        cursor: 'pointer',
        transition: '0.3s',
        boxShadow: '0 8px 24px rgba(37,99,235,0.35)'
    }
}

export default Home