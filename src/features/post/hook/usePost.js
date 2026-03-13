import React from 'react'
import { getFeed } from '../service/post.api'
import { useContext } from 'react'
import { PostContext } from '../post.context'

 const usePost = () => {

    const context = useContext(PostContext)
    
    const { loading, setLoading, Post, setPost, Feed, setFeed } = context;

    const HandleGetFeed = async () =>{
        setLoading(true)
        const data = await getFeed()
        setFeed(data.posts)
        setLoading(false)
    }

    return {loading,Feed,Post,HandleGetFeed}


}   

export default usePost
