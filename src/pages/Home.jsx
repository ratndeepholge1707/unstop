import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Card, Avatar, Button, Typography } from 'antd'
import { LogoutOutlined } from '@ant-design/icons'
import emily from '../assets/emily.jpg'


const { Title, Text } = Typography


export default function Home() {
    const navigate = useNavigate()
    const raw = localStorage.getItem('unstop_auth')
    const auth = raw ? JSON.parse(raw) : null
    const user = auth?.user || {}


    const logout = () => {
        localStorage.removeItem('unstop_auth')
        navigate('/auth/login')
    }


    return (
        <div className="home-root" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
           <Title level={3} style={{ textAlign: 'center', marginBottom: 18 }}>
                Welcome to<br />
                <span style={{ color: '#6358DC', fontSize: '3rem', fontWeight: 'bold' }}>Unstop</span>
            </Title>
            <Card className="home-card">
                <div style={{ textAlign: 'center' }}>
                    <Avatar size={96} src={emily || 'https://i.pravatar.cc/300'} />
                    <div style={{ marginTop: 12 }}>
                        <Text strong style={{ display: 'block', color:'#6358DC' }}>{user.firstName ? `${user.firstName} ${user.lastName || ''}` : user.username || 'User'}</Text>
                        <Text type="secondary" style={{ display: 'block' ,marginTop: 6}}>{user.email}</Text>
                        <Text style={{ display: 'block', marginTop: 6 }}>{user.gender || ''}</Text>
                    </div>
                    <div style={{ marginTop: 18 }}>
                        <Button
                            icon={<LogoutOutlined />}
                            onClick={logout}
                            type="primary"
                            style={{ backgroundColor: '#6358DC', borderColor: '#6358DC', color: '#fff' }}
                        >
                            Logout
                        </Button>
                    </div>
                </div>
            </Card>
        </div>

    )
}