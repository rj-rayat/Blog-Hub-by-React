import React, { useEffect, useState } from 'react'
import { deleteBlogs, getBlogs } from '../../utils/dbBlog'
import { Link } from 'react-router'
import { Cross, CrossIcon, Delete, Drum, X } from 'lucide-react'
import { TbBrush } from 'react-icons/tb'
import { FiDelete } from 'react-icons/fi'

export default function BookMark() {
  const [blogs, setBlogs] = useState([])

  useEffect(()=>{
    const storedBlogs = getBlogs()
    setBlogs(storedBlogs)
  }, [])

  const deleteBookmark = (id)=>{
    deleteBlogs(id)
    const storedBlogs = getBlogs()
    setBlogs(storedBlogs)
    console.log(id)
  }
  return (
    <div className=' max-w-7xl mx-auto py-20'>
      <h1 className='text-2xl font-bold'>Bookmarks</h1>
      <div className='grid justify-center grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 mt-10'>
        {
          blogs?.map((item) => (
            
              <div className='shadow-md border border-gray-100 rounded-xl p-2 relative'>
                <img role="presentation" className="object-cover w-full rounded h-44 " src={item?.cover_image} />
                <div className="p-6 space-y-2">
                  <h3 className="text-2xl font-semibold group-hover:underline group-focus:underline">{item?.title}</h3>
                  <span className="text-xs ">{new Date(item?.published_at).toLocaleString()}</span>
                  <Link to={`/single-blog/${item?.id}`} key={item?.id} >
                  <p>{item?.description}</p>
                  </Link>
                </div>

                <div>
                  <button onClick={()=> deleteBookmark(item?.id)} className='bg-red-600 p-1 cursor-pointer rounded-full text-white absolute -top-2 -right-2'> <X/> </button>
                </div>
              </div>
            
          ))
        }
      </div>
    </div>
  )
}
