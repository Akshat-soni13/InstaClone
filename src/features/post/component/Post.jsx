import React from 'react'

const Post = ({user,post}) => {
      // console.log("ho",post,user)
  return (
      <div className='post'>
            <div className='up'>
                  <div className="img-wrapper">
                        <img src={user.profileImage}></img>
                  </div>
                  <p>{user.username}</p>                  
            </div>
            <div className='middle'>
               <img src={post.imgUrl}></img>
              <div className='icon'>
                  <div className="left">
                        
                     <button><i className={
    post.isliked
      ? "ri-heart-fill like"
      : "ri-heart-line Nolike"
  }></i></button>
                     <button><i className="ri-chat-3-fill"></i></button>
                     <button><i className="ri-share-fill"></i></button>
                  </div>
                  <div className="right">
                     <button><i class="ri-bookmark-line"></i></button>
                    
                  </div>

              </div>


            </div>
            <div className="bott">
                  <p className='caption'>{user.bio} </p>
            </div>
          
        </div>
  )
}

export default Post