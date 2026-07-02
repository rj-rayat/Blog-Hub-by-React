import React, { useState } from 'react'
import { Link, Outlet, useLoaderData, useNavigation } from 'react-router'
import Loader from '../../components/Loader'
import { Bookmark } from 'lucide-react'
import toast from 'react-hot-toast'
import { saveBlogs } from '../../utils/dbBlog'

export default function SingleBlog() {
    const [tabIndex , setTabIndex] = useState(0)
    const blogs = useLoaderData()
    const navigation = useNavigation()
    const {
        id,
        title,
        user,
        published_at,
        reading_time_minutes,
        public_reactions_count,
        comments_count,
        tags

    } = blogs

    const handleBokmark = (blog) => {
        saveBlogs(blog)
    }

    if (navigation.state === 'loading') return <Loader/>

    return (
        <div className="max-w-2xl px-6 py-16 mx-auto space-y-12">
            <article className="space-y-8 ">
                <div className="space-y-6">
                    <h1 className="text-4xl font-bold md:tracking-tight md:text-5xl">{title}</h1>
                    <div className="flex flex-col items-start justify-between w-full md:flex-row md:items-center text-gray-400 dark:text-gray-600">
                        <div className="flex items-center md:space-x-2">
                            <img src={user.profile_image} alt="" className="w-4 h-4 border rounded-full bg-gray-500 dark:bg-gray-500 border-gray-700 dark:border-gray-300" />
                            <p className="text-sm">{new Date(published_at).toLocaleString()}  </p>
                        </div>
                        <p className="shrink-0 mt-3 text-sm md:mt-0">{reading_time_minutes} min read • {public_reactions_count} React  • {comments_count} Comment</p>
                    </div>
                </div>
                <div className="">
                    <div className="flex  mx-4 overflow-x-auto overflow-y-hidden  flex-nowrap  ">
                        <Link to={''} onClick={()=> setTabIndex(0)} rel="noopener noreferrer" href="#" className={`flex items-center shrink-0 px-5 py-3 space-x-2  ${tabIndex === 0 ? "border border-gray-400 border-b-0 rounded-t-lg" : "border-b border-gray-400" }`}>
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                                <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
                            </svg>
                            <span>Content</span>
                        </Link>
                        <Link to={'author'} onClick={()=> setTabIndex(1)} rel="noopener noreferrer" href="#" className={`flex items-center shrink-0 px-5 py-3 space-x-2  ${tabIndex === 1 ? "border border-gray-400 border-b-0 rounded-t-lg" : "border-b border-gray-400" }`}>
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                                <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
                                <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
                            </svg>
                            <span>Author</span>
                        </Link>

                        <div title='Add Bookmark' onClick={()=>handleBokmark(blogs)} className='bg-purple-600 w-12 rounded-sm text-white flex justify-center items-center cursor-pointer ml-4.5 '>
                            <Bookmark></Bookmark>
                        </div>
                       
                    </div>
                </div>

                <Outlet/>
            </article>
           
        </div>
    )
}
