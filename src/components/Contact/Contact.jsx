import React from 'react'
import { useAuth0 } from "@auth0/auth0-react";
import "./Contact.css"
import { use } from 'react';

function Contact() {
    const { isAuthenticated, logout, loginWithRedirect, user, isLoading } = useAuth0();
  return (
    <>
     <header className='con'>
        <h1>Contact Us</h1>
    </header>
    <main>
        <form>
            <label htmlFor="name">Name:</label>
            <input type="text" id="name" name="name" value={user.name} /><br /><br />
            <label htmlFor="email">Email:</label>
            <input type="email" id="email" name="email" value={user.email} /><br /><br />
            <label htmlFor="message">Message:</label>
            <textarea id="message" name="message"></textarea><br /><br />
            <input type="submit" value="Send" />
        </form>
    </main>
    <footer>
        <p>&copy; 2025 Contact Us</p>
    </footer>
    
    </>
  )
}

export default Contact