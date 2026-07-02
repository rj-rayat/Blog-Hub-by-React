import React from 'react'

export default function Hero() {
    return (
        <div className="hero bg-base-200 h-screen">
            <div className="hero-content text-center">
                <div className="">
                    <h1 className="text-5xl font-bold">Welcome to <span className='font-bold bg-linear-to-r from-orange-700 via-blue-500 to-green-400 text-transparent bg-clip-text animate-gradient'>ByteBlaze</span></h1>
                    <p className="py-6">
                        Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda excepturi exercitationem <br />
                        quasi. In deleniti eaque aut repudiandae et a id nisi.
                    </p>
                    <div className='flex gap-4 justify-center'>
                        <a href="#_" className="relative inline-block px-4 py-2 font-medium group">
                            <span className="absolute inset-0 w-full h-full transition duration-200 ease-out transform translate-x-1 translate-y-1 bg-blue-600 group-hover:translate-x-0 group-hover:translate-y-0"></span>
                            <span className="absolute inset-0 w-full h-full bg-white border-2 border-purple-600 group-hover:bg-blue-600"></span>
                            <span className="relative text-black group-hover:text-white">Read Blogs</span>
                        </a>

                        <a href="#_" className="relative inline-block px-4 py-2 font-medium group">
                            <span className="absolute inset-0 w-full h-full transition duration-200 ease-out transform translate-x-1 translate-y-1 bg-blue-600 group-hover:translate-x-0 group-hover:translate-y-0"></span>
                            <span className="absolute inset-0 w-full h-full bg-white border-2 border-purple-600 group-hover:bg-blue-600"></span>
                            <span className="relative text-black group-hover:text-white">Bookmarks</span>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    )
}

