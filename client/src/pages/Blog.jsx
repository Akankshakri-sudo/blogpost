import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { assets, blog_data, comments_data } from '../assets/assets'
import Moment from 'moment'
import Footer from '../components/Footer'
import Loader from '../components/Loader'

const Blog = () => {
  const { id } = useParams()
  const [data, setData] = useState(null)
  const [comments, setComments] = useState([])
const [name, setName] = useState('')
const [content, setContent] = useState('')

  const fetchBlogData=async()=>{
    const data=blog_data.find(item=>item._id===id)
    setData(data)
  }
  const fetchComments=async()=>{
    setComments(comments_data)
  }
  
  const addComment =async(e)=>{
    e.preventDefault();
  }

  useEffect(()=>{
    fetchBlogData()
    fetchComments()
  },[])

  
  if (!data) {
    return <div className="mt-20 text-center"><Loader /></div>
  }

  return (
    <div className="relative">
      {/* Background */}
      <img
        src={assets.gradientBackground}
        alt=""
        className="absolute -top-50 -z-1 opacity-50"
      />

      {/* Header Section */}
      <div className="mt-20 text-gray-600 flex flex-col items-center px-4">
        <p className="text-primary py-4 font-medium text-center">
          Published on {Moment(data.createdAt).format('MMMM Do YYYY')}
        </p>

        <h1 className="text-2xl sm:text-5xl font-semibold text-gray-800 text-center">
          {data.title}
        </h1>

        <h2 className="my-5 text-center text-gray-500 max-w-lg">
          {data.subTitle}
        </h2>

        <p className="inline-block py-1 px-4 rounded-full mb-6 border text-sm border-primary/35 bg-primary/5 font-medium text-primary">
          Akanksha
        </p>
      </div>

      {/* Blog Content */}
      <div className="mx-8 sm:mx-20 xl:mx-32 my-10 px-4 flex flex-col items-center">
        <div className="max-w-5xl w-full">
  {/* Image */}
  <img
    src={data.image}
    alt=""
    className="rounded-3xl mb-8 w-full max-w-3xl mx-auto"
  />

  {/* Content */}
  <div
    className="rich-text prose prose-lg text-center max-w-3xl mx-auto"
    dangerouslySetInnerHTML={{ __html: data.description }}
  />

  {/* Comment Section */}
  <div className='mt-14 mb-10 max-w-3xl mx-auto'>
    <p className='text-center font-semibold mb-4'>Comments ({comments.length})</p>
    <div className='flex flex-col gap-4'>
      {comments.map((item, index) =>(
        <div key={index} className='relative bg-primary/2 border border-primary/5 max-w-xl p-4 rounded text-gray-600 mx-auto'>
          <div className='flex items-center gap-2 mb-2'>
            <img src={assets.user_icon} alt="" className='w-6'/>
            <p className='font-medium'>{item.name}</p>
          </div>
          <p className='text-sm max-w-md pl-8'>{item.content}</p>
          <div className='absolute right-4 bottom-3 flex items-center gap-2 text-xs'>{Moment(item.createdAt).fromNow()}</div>
        </div>
      ) )}
    </div>
  </div>
  <div className='max-w-3xl mx-auto'>
     <p className='font-semibold mb-4'>Add your comment</p>
     <form onSubmit={addComment} className='flex flex-col items-start gap-4 max-w-lg'>
      <input onChange={(e)=>setName(e.target.value)} value={name} type="text" placeholder='Name' required className='w-full p-2 border border-gray-300 rounded outline-none'/>
      <textarea onChange={(e)=>setContent(e.target.value)} value={content} placeholder='Comment' className='w-full p-2 border border-gray-300 rounded outline-none h-48'></textarea>
      <button type='submit' className='bg-primary text-white rounded p-2 px-8 hover:scale-102 transition-all cursor-pointer'>Submit</button>

     </form>
  </div>
{/*Share Buttons */}
  <div className='my-24 max-w-3xl mx-auto'>
      <p className='font-semibold my-4'>Share this article on social media</p>
      <div className='flex'>
      <img src={assets.facebook_icon} width={50} alt="" className='w-8 mr-4'/>
      <img src={assets.twitter_icon} width={50} alt="" className='w-8 mr-4'/>
      <img src={assets.googleplus_icon} width={50} alt="" className='w-8 mr-4'/>
      </div>
  </div>
    </div>
    
  </div>
  <Footer>

    </Footer>
    </div>
  )
}

export default Blog