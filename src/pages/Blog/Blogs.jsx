import React, { useEffect, useState } from 'react'
import { Link, useNavigation } from 'react-router'
import Loader from '../../components/Loader'

export default function Blogs() {
 
  const [blogs, setBlogs] = useState([])
  const [loading, setLoading] = useState(true)

 

  useEffect(()=>{
    fetch('https://dev.to/api/articles?top=30')
    .then(res => res.json())
    .then(data => 
      setBlogs(data),
      setLoading(false)
    )
  }, [])

  if (loading) {
    return <Loader/>
  }
  return (
   <section className="">
	<div className="container max-w-6xl p-6 mx-auto space-y-6 sm:space-y-12">
		<Link to={`/single-blog/${blogs[0]?.id}`}  className="block max-w-sm gap-3 mx-auto sm:max-w-full group hover:no-underline focus:no-underline lg:grid lg:grid-cols-12 ">
			<img src={blogs[0]?.cover_image} alt="" className="object-cover w-full h-64 rounded sm:h-96 lg:col-span-7 bg-gray-500 " />
			<div className="p-6 space-y-2 lg:col-span-5">
				<h3 className="text-2xl font-semibold sm:text-4xl ">{blogs[0]?.title}</h3>
				<span className="text-xs ">{new Date(blogs[0]?.published_at).toLocaleString()}</span>
				<p>{blogs[0]?.description}</p>
			</div>
		</Link>
		<div className="grid justify-center grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
			
   
      {
      blogs?.map((item)=>(
        <Link to={`/single-blog/${item?.id}`} key={item?.id} >
          <div>
          <img role="presentation" className="object-cover w-full rounded h-44 " src={item?.cover_image} />
          <div className="p-6 space-y-2">
            <h3 className="text-2xl font-semibold group-hover:underline group-focus:underline">{item?.title}</h3>
            <span className="text-xs ">{new Date(item?.published_at).toLocaleString()}</span>
            <p>{item?.description}</p>
          </div>
			  </div>
        </Link>
      ))
    }

		
		</div>
		<div className="flex justify-center">
			<button type="button" className="px-6 py-3 text-sm rounded-md hover:underline ">Load more posts...</button>
		</div>
	</div>
</section>
  )
}
