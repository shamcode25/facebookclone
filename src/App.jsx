import { useState } from 'react'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import Feed from './components/Feed'
import Login from './components/Login'
import './App.css'

function App() {
  const [user, setUser] = useState(null)
  const [posts, setPosts] = useState([
    {
      id: 1,
      author: 'John Doe',
      authorAvatar: 'https://i.pravatar.cc/150?img=1',
      content: 'Just finished building a Facebook clone! 🚀',
      timestamp: '2 hours ago',
      likes: 15,
      comments: [
        { id: 1, author: 'Jane Smith', text: 'Great work!', timestamp: '1 hour ago' }
      ],
      liked: false
    },
    {
      id: 2,
      author: 'Jane Smith',
      authorAvatar: 'https://i.pravatar.cc/150?img=2',
      content: 'Beautiful day for coding! ☀️',
      timestamp: '5 hours ago',
      likes: 8,
      comments: [],
      liked: false
    }
  ])

  const handleLogin = (username) => {
    setUser({
      name: username,
      avatar: `https://i.pravatar.cc/150?u=${username}`
    })
  }

  const handleLogout = () => {
    setUser(null)
  }

  const addPost = (content) => {
    const newPost = {
      id: posts.length + 1,
      author: user.name,
      authorAvatar: user.avatar,
      content,
      timestamp: 'Just now',
      likes: 0,
      comments: [],
      liked: false
    }
    setPosts([newPost, ...posts])
  }

  const toggleLike = (postId) => {
    setPosts(posts.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          liked: !post.liked,
          likes: post.liked ? post.likes - 1 : post.likes + 1
        }
      }
      return post
    }))
  }

  const addComment = (postId, commentText) => {
    setPosts(posts.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          comments: [
            ...post.comments,
            {
              id: post.comments.length + 1,
              author: user.name,
              text: commentText,
              timestamp: 'Just now'
            }
          ]
        }
      }
      return post
    }))
  }

  if (!user) {
    return <Login onLogin={handleLogin} />
  }

  return (
    <div className="app">
      <Header user={user} onLogout={handleLogout} />
      <div className="app-body">
        <Sidebar user={user} />
        <Feed 
          posts={posts} 
          user={user}
          onAddPost={addPost}
          onToggleLike={toggleLike}
          onAddComment={addComment}
        />
      </div>
    </div>
  )
}

export default App

