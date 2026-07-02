import React from 'react'
import Markdown from 'react-markdown'
import { useLoaderData } from 'react-router'
import rehypeRaw from 'rehype-raw'

export default function Content() {
    const {
        title,
        user,
        published_at,
        reading_time_minutes,
        public_reactions_count,
        comments_count,
        tags,
        cover_image,
        description,
        body_html

    } = useLoaderData()
    return (
        <div>
            {


                <div>
                    <img role="presentation" className="object-cover w-full rounded h-44 " src={cover_image} />
                    <div className="p-6 space-y-2">
                        <h3 className="text-2xl font-semibold group-hover:underline group-focus:underline">{title}</h3>
                        <span className="text-xs ">{new Date(published_at).toLocaleString()}</span>
                        <p>{description}</p>

                       
                    </div>

                   
                </div>

                

            }


            
             <div>
                <div className="flex flex-wrap py-6 gap-2 border-t border-dashed border-gray-400 dark:border-gray-600">
                    {
                        tags.map(item =>(
                            <a className="font-bold">#{item}</a>
                        ))
                    }
                    
                </div>
               
            </div>

            <div>
           <Markdown children={body_html} rehypePlugins={[rehypeRaw]} />
            </div>
        </div>
    )
}
