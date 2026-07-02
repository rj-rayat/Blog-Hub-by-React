import toast from "react-hot-toast"

export const getBlogs = () =>{
    let blogs = []
    const storedBlogs = localStorage.getItem('blogs')
    if (storedBlogs){
        blogs = JSON.parse(storedBlogs)
    }

    return blogs

}

export const saveBlogs = (blog)=>{
    let blogs = getBlogs();
    const isExist = blogs.find(item => item.id === blog.id)

    if (isExist){
        return toast.error("Item already bookmarked")
    }

    blogs.push(blog)
    localStorage.setItem('blogs', JSON.stringify(blogs))
    toast.success('Item bookmarked')
}

export const deleteBlogs = (id)=>{
    let blogs = getBlogs();
    const remaining = blogs.filter(a => a.id !== id)
    localStorage.setItem('blogs', JSON.stringify(remaining))
    toast.success('Item Deleted')
}