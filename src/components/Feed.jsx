import { useState } from 'react'
import Post from './Post'
import CreatePost from './CreatePost'
import './Feed.css'

function Feed({ posts, user, onAddPost, onToggleLike, onAddComment }) {
  return (
    <div className="feed">
      <CreatePost user={user} onAddPost={onAddPost} />
      <div className="posts-container">
        {posts.map(post => (
          <Post
            key={post.id}
            post={post}
            currentUser={user}
            onToggleLike={onToggleLike}
            onAddComment={onAddComment}
          />
        ))}
      </div>
    </div>
  )
}

export default Feed

