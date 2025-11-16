import { useState } from 'react'
import './Post.css'

function Post({ post, currentUser, onToggleLike, onAddComment }) {
  const [commentText, setCommentText] = useState('')
  const [showComments, setShowComments] = useState(false)

  const handleCommentSubmit = (e) => {
    e.preventDefault()
    if (commentText.trim()) {
      onAddComment(post.id, commentText)
      setCommentText('')
      setShowComments(true)
    }
  }

  return (
    <div className="post">
      <div className="post-header">
        <img src={post.authorAvatar} alt={post.author} className="post-avatar" />
        <div className="post-author-info">
          <span className="post-author-name">{post.author}</span>
          <span className="post-timestamp">{post.timestamp}</span>
        </div>
      </div>
      <div className="post-content">
        <p>{post.content}</p>
      </div>
      <div className="post-stats">
        <div className="post-likes">
          {post.likes > 0 && (
            <>
              <svg width="16" height="16" fill="#1877f2" viewBox="0 0 24 24">
                <path d="M13.12 2.06L3.12 12.06c-.39.39-.39 1.02 0 1.41l8.59 8.59c.39.39 1.02.39 1.41 0l9.99-9.99c.39-.39.39-1.02 0-1.41l-8.59-8.59c-.39-.39-1.02-.39-1.41 0z"/>
              </svg>
              <span>{post.likes}</span>
            </>
          )}
        </div>
        {post.comments.length > 0 && (
          <button 
            className="comments-toggle"
            onClick={() => setShowComments(!showComments)}
          >
            {post.comments.length} {post.comments.length === 1 ? 'comment' : 'comments'}
          </button>
        )}
      </div>
      <div className="post-actions">
        <button 
          className={`post-action-btn ${post.liked ? 'liked' : ''}`}
          onClick={() => onToggleLike(post.id)}
        >
          <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
            {post.liked ? (
              <path d="M13.12 2.06L3.12 12.06c-.39.39-.39 1.02 0 1.41l8.59 8.59c.39.39 1.02.39 1.41 0l9.99-9.99c.39-.39.39-1.02 0-1.41l-8.59-8.59c-.39-.39-1.02-.39-1.41 0z"/>
            ) : (
              <path d="M16 4c0-1.11.89-2 2-2s2 .89 2 2-.89 2-2 2-2-.89-2-2zm4 18v-6h2.5l-2.54-7.63A1.5 1.5 0 0 0 18.54 7H16.5c-.8 0-1.54.5-1.85 1.26l-1.85 4.74L12 13v5h4zm-11.5 0c.83 0 1.5-.67 1.5-1.5s-.67-1.5-1.5-1.5S7 19.67 7 20.5 7.67 22 8.5 22zm-1-6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/>
            )}
          </svg>
          <span>Like</span>
        </button>
        <button 
          className="post-action-btn"
          onClick={() => setShowComments(!showComments)}
        >
          <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
            <path d="M21.99 4c0-1.1-.89-2-2-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h14l4 4-.01-18zM18 14H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z"/>
          </svg>
          <span>Comment</span>
        </button>
      </div>
      {showComments && (
        <div className="post-comments">
          {post.comments.map(comment => (
            <div key={comment.id} className="comment">
              <img 
                src={`https://i.pravatar.cc/150?u=${comment.author}`} 
                alt={comment.author} 
                className="comment-avatar"
              />
              <div className="comment-content">
                <div className="comment-header">
                  <span className="comment-author">{comment.author}</span>
                  <span className="comment-timestamp">{comment.timestamp}</span>
                </div>
                <p className="comment-text">{comment.text}</p>
              </div>
            </div>
          ))}
          <form onSubmit={handleCommentSubmit} className="comment-form">
            <img src={currentUser.avatar} alt={currentUser.name} className="comment-form-avatar" />
            <input
              type="text"
              placeholder="Write a comment..."
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              className="comment-input"
            />
            <button type="submit" className="comment-submit" disabled={!commentText.trim()}>
              Post
            </button>
          </form>
        </div>
      )}
    </div>
  )
}

export default Post

