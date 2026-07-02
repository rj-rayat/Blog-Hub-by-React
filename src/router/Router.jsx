import React from 'react'
import { createBrowserRouter } from 'react-router'
import Home from '../pages/Home'
import MainLayout from '../layout/MainLayout'
import Blogs from '../pages/Blog/Blogs'
import BookMark from '../pages/Bookmark/BookMark'
import SingleBlog from '../pages/BlogDetails/SingleBlog'
import Content from '../components/Content'
import Author from '../components/Author'



export const router = createBrowserRouter([
    {
    path: "/",
    element: <MainLayout></MainLayout>,
    children:[
            {index:true, path:"/",element: <Home/> },
            {path:"/blogs", element: <Blogs/> },
            {path:"/bookmarks", element: <BookMark/> },
            {
                path:"/single-blog/:id", 
                element: <SingleBlog/>,
                loader:({params}) => fetch(`https://dev.to/api/articles/${params.id}`),
                children:[
                    {
                        index:true, 
                        element:<Content/>,
                        loader:({params}) => fetch(`https://dev.to/api/articles/${params.id}`),
                    },
                    {
                        path:"author", 
                        element:<Author/>,
                        loader:({params}) => fetch(`https://dev.to/api/articles/${params.id}`),
                    }
                ]


             },
           
            
        ]
    },
])
