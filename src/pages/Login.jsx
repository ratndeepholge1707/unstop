import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Card, Input, Button, Checkbox, Typography, Divider, message } from 'antd'
import { UserOutlined, MailOutlined, LockOutlined, EyeInvisibleOutlined, EyeOutlined } from '@ant-design/icons'
import axios from 'axios'
import logo1 from '../assets/Logo1.png'
import account from '../assets/account_circle.svg'
import key from '../assets/key.svg'
import mail from '../assets/mail.svg'
import eye from '../assets/visibility.svg'


const { Title, Text, Link } = Typography


const emailRegex = /^\S+@\S+\.\S+$/

export default function Login() {
    const navigate = useNavigate()
    const [username, setUsername] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [remember, setRemember] = useState(false)
    const [loading, setLoading] = useState(false)
    const [showPwd, setShowPwd] = useState(false)


    const validate = () => {
        if (username !== 'emilys') {
            message.error('Username must be exactly "emilys"')
            return false
        }
        if (!emailRegex.test(email)) {
            message.error('Please enter a valid email.')
            return false
        }
        if (password.length < 8) {
            message.error('Password must be at least 8 characters long.')
            return false
        }
        return true
    }


    const onSubmit = async () => {
        if (!validate()) return
        setLoading(true)
        try {
            // DummyJSON login API expects username & password; email is optional
            const payload = {
                username: username,
                password: password,
                email: email,
                expiresInMins: 30
            }
            const res = await axios.post('https://dummyjson.com/auth/login', payload)
            // store
            const auth = {
                token: res.data.token || null,
                user: res.data
            }
            if (remember) {
                localStorage.setItem('unstop_auth', JSON.stringify(auth))
            } else {
                // Still persist (task requires persistence), but to follow "remember me" we persist either way.
                localStorage.setItem('unstop_auth', JSON.stringify(auth))
            }


            message.success('Login successful')
            navigate('/home')
        } catch (err) {
            const errMsg = err?.response?.data?.message || err.message || 'Login failed'
            message.error(errMsg)
        } finally {
            setLoading(false)
        }
    }


    return (
        <div className="page-root">
            <div className="login-container">
                <div className="login-left">
                    <img src={logo1} alt="" />
                </div>
                <div className="login-right">
                    <Card className="login-card" bordered={false}>
                        <div style={{ textAlign: 'left' }}>
                            <p  style={{ marginBottom: 0, fontSize :22, color: '#1C1B1F' }}>Welcome to</p>
                            <Title level={1} style={{ color: '#6358DC', fontWeight: 'bold' }}>Unstop</Title>
                        </div>


                        <Button block className="social-btn google">
                            <img src="https://www.svgrepo.com/show/355037/google.svg" alt="g" style={{ height: 18, marginRight: 10 }} />
                            Login with Google
                        </Button>


                        <Button block className="social-btn facebook" style={{ marginTop: 12 }}>
                            <img src="https://upload.wikimedia.org/wikipedia/commons/4/4d/F_icon_reversed.svg" alt="f" style={{ height: 18, marginRight: 10 }} />
                            Login with Facebook
                        </Button>


                        <Divider>OR</Divider>


                        <div style={{ marginBottom: 12 }}>
                            <Text strong>User name</Text>
                            <Input
                                placeholder="username"
                                prefix={<img src={account} alt="account" style={{ width: 20, height: 20 }} />}
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                style={{ 
                                    marginTop: 8, 
                                    backgroundColor: '#F4F4F4', 
                                    borderColor: '#F4F4F4' 
                                }}
                            />
                        </div>


                        <div style={{ marginBottom: 12 }}>
                            <Text strong>Email</Text>
                            <Input
                                placeholder="username@gmail.com"
                                prefix={<img src={mail} alt="account" style={{ width: 20, height: 20 }} />}
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                               style={{ 
                                    marginTop: 8, 
                                    backgroundColor: '#F4F4F4', 
                                    borderColor: '#F4F4F4' 
                                }}
                            />
                        </div>


                        <div style={{ marginBottom: 8 }}>
                            <Text strong>Password</Text>
                            <Input
                                placeholder="***********"
                                 prefix={<img src={key} alt="account" style={{ width: 20, height: 20 }} />}
                                type={showPwd ? 'text' : 'password'}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                style={{ 
                                    marginTop: 8, 
                                    backgroundColor: '#F4F4F4', 
                                    borderColor: '#F4F4F4' 
                                }}
                                suffix={showPwd ? 
                                <img
                                    src={eye}
                                    alt="toggle password"
                                    onClick={() => setShowPwd(false)}
                                    style={{ width: 16, height: 16, cursor: 'pointer' }}
                                /> 
                                : <EyeOutlined onClick={() => setShowPwd(true)} />}
                            />
                        </div>
                        <div className="row-between" style={{ marginBottom: 16 }}>
                            <Checkbox checked={remember} onChange={(e) => setRemember(e.target.checked)}>Remember me</Checkbox>
                            <Link style={{color :'#6358DC'}}>Forgot Password?</Link>
                        </div>


                        <Button 
                            block 
                            size="large" 
                            onClick={onSubmit} 
                            loading={loading}
                            style={{ backgroundColor: '#6358DC', borderColor: '#6358DC', color: '#fff' }}
                            >
                            Login
                         </Button>


                        <div style={{ textAlign: 'center', marginTop: 12 }}>
                            Don't have an account? <Link style={{color :'#6358DC'}}>Register</Link>
                        </div>


                    </Card>
                </div>
            </div>
        </div>
    )
}