import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { RouterProvider } from 'react-router'
import { router } from './router/router.jsx'
import toast, { Toaster } from 'react-hot-toast';


createRoot(document.getElementById('root')).render(
 <>
    <RouterProvider router={router}></RouterProvider>
    <Toaster/>
 </>
)
