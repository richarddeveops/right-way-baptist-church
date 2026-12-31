import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './styles.css'
import './advanced-2027.css'
import './advanced-2027.js'
if ('serviceWorker' in navigator) window.addEventListener('load',()=>navigator.serviceWorker.register('/sw.js').catch(error=>console.warn('Service worker registration failed:',error)))
createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>)