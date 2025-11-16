import { useState } from 'react'
import './CreatePost.css'

function CreatePost({ user, onAddPost }) {
  const [content, setContent] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (content.trim()) {
      onAddPost(content)
      setContent('')
    }
  }

  return (
    <div className="create-post">
      <div className="create-post-header">
        <img src={user.avatar} alt={user.name} className="create-post-avatar" />
        <form onSubmit={handleSubmit} className="create-post-form">
          <input
            type="text"
            placeholder={`What's on your mind, ${user.name}?`}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="create-post-input"
          />
        </form>
      </div>
      <div className="create-post-actions">
        <button 
          type="button"
          onClick={handleSubmit}
          className="post-button"
          disabled={!content.trim()}
        >
          Post
        </button>
      </div>
    </div>
  )
}

export default CreatePost

