import React, { useState, useEffect } from 'react';
import { Container, Form, Button, Card, Navbar } from 'react-bootstrap';
import './LoginForm.css'; 
//import { useNavigate } from 'react-router-dom'

import {
  signInWithEmailAndPassword,
  onAuthStateChanged,
  GoogleAuthProvider
} from 'firebase/auth'
import { auth } from '../Config/firebase-config';

export const LoginForm = () => {
  const [loginEmail, setLoginEmail] = useState('')
  const [loginPass, setLoginPass] = useState('')
  const [userInfo, setUserInfo] = useState('')
  //const navigate = useNavigate()

    const login = async () => {
        try {
        const user = await signInWithEmailAndPassword(auth, loginEmail, loginPass)
        console.log(user)
        //navigate('/main') 
    } catch (error) {
        console.error(error.message)
  }
}

  useEffect(() => {
    onAuthStateChanged(auth, (currentUser) => {
      setUserInfo(currentUser)
    })
  }, [userInfo])

/*    const logout = async () => {
    await signOut(auth) 
  } */

    return (
        <div className="login-background">
            {/* Barra de navegación superior */}
            <Navbar className="top-navbar">
                <Container>
                    <Navbar.Brand href="#home" className="d-flex align-items-center">
                        {/* Si tienes un logo, descomenta la siguiente línea y usa tu variable 'logo' */}
                        {/* <img
                            alt="Logo Nombre TBD"
                            src={logo} 
                            className="d-inline-block align-top me-2"
                            height="30" 
                        /> */}
                        <span className="logo-placeholder">X</span> 
                        NOMBRE, TBD.
                    </Navbar.Brand>
                </Container>
            </Navbar>

            {/* Contenedor principal del formulario centrado */}
            {/* Se usa flex-column para apilar el texto de bienvenida y el card */}
            <Container className="d-flex flex-column justify-content-center align-items-center min-vh-100"> 
                
                {/* SECCIÓN DE BIENVENIDA FUERA DEL CARD */}
                {/* La clase text-center centra el contenido interno de este div */}
                <div className="text-center mb-4 welcome-section-outside"> 
                    <h1 className="welcome-text">Bienvenido a</h1>
                    <h2 className="brand-name">NOMBRE TBD</h2>
                    <p className="tagline">Mejorando tu experiencia gastronómica</p>
                </div>

                {/* El Login Card con los estilos ajustados */}
                <Card className="login-card"> 
                    <Card.Body>
                        {/* El formulario y los botones/enlaces de login van aquí */}
                        <Form onSubmit={login}>
                            <Form.Group className="mb-3" controlId="formBasicEmail">
                                <Form.Control
                                    type="email"
                                    placeholder="Correo electrónico" 
                                    value={loginEmail}
                                    onChange={(e) => setLoginEmail(e.target.value)}
                                    className="login-input"
                                />
                            </Form.Group>

                            <Form.Group className="mb-3" controlId="formBasicPassword">
                                <Form.Control
                                    type="password"
                                    placeholder="Contraseña" 
                                    value={loginPass}
                                    onChange={(e) => setLoginPass(e.target.value)}
                                    className="login-input"
                                />
                            </Form.Group>

                            <div className="d-grid gap-2">
                                <Button variant="primary" type="submit" className="login-button">
                                    Entrar
                                </Button>
                            </div>
                        </Form>

                        <div className="text-center my-3">
                            <span className="separator">o</span>
                        </div>

                        <div className="d-grid gap-2">
                            <Button variant="outline-light" className="other-login-button">
                                Acceder de otra forma
                            </Button>
                        </div>

                        <div className="text-center mt-3">
                            <a href="#" className="forgot-password-link">¿Olvidaste tu contraseña?</a>
                        </div>

                        <div className="text-center mt-2">
                            <span className="no-account-text">¿No tienes una cuenta?</span>{' '}
                            <a href="#" className="register-link">Regístrate</a>
                            
                            
                        </div>
                    </Card.Body>
                </Card>
            </Container>
        </div>
    );
};

export default LoginForm;