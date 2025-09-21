// src/pages/Forum.tsx

import React, { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { Link } from 'react-router-dom';

// --- Dummy Posts about College Stress ---
const dummyPosts = [
  {
    id: 101,
    title: "Feeling overwhelmed with exam pressure",
    content: "The final exams are coming up and I feel like I can't keep up with the syllabus. I'm studying all day but nothing seems to stick. How do you guys deal with this kind of academic stress?",
    is_anonymous: false,
    created_at: new Date(Date.now() - 86400000).toISOString(), // 1 day ago
    profiles: { full_name: 'Priya S.', avatar_url: 'https://i.pravatar.cc/150?img=5' }
  },
  {
    id: 102,
    title: "Struggling to make friends in a new city",
    content: "I moved here for college and I still haven't found a solid group of friends. It gets really lonely on the weekends seeing everyone else go out. Any advice on how to meet new people?",
    is_anonymous: true,
    created_at: new Date(Date.now() - 172800000).toISOString(), // 2 days ago
    profiles: { full_name: 'Anonymous', avatar_url: 'https://i.pravatar.cc/150?u=anonymous' }
  },
  {
    id: 103,
    title: "Is it normal to feel this much burnout?",
    content: "Between classes, assignments, and a part-time job, I'm completely exhausted. I have no motivation left. Is this what burnout feels like? I'm worried it's affecting my grades.",
    is_anonymous: false,
    created_at: new Date(Date.now() - 259200000).toISOString(), // 3 days ago
    profiles: { full_name: 'Raj K.', avatar_url: 'https://i.pravatar.cc/150?img=8' }
  },
];


export default function ForumPage() {
  const [posts, setPosts] = useState(dummyPosts);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(false);

  // --- STYLES ---
  const postCardStyle: React.CSSProperties = {
    backgroundColor: 'white',
    borderRadius: '12px',
    border: '1px solid #e0e0e0',
    marginBottom: '20px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
  };

  const postHeaderStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    padding: '15px 20px',
    borderBottom: '1px solid #e0e0e0'
  };

  const postContentStyle: React.CSSProperties = {
    padding: '20px',
  };

  const postActionsStyle: React.CSSProperties = {
    display: 'flex',
    gap: '20px',
    padding: '10px 20px',
  };

  // This function is now a mock function for the prototype
  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !content) {
      alert("Please fill in both the title and content.");
      return;
    }

    const newPost = {
      id: Math.random(),
      title,
      content,
      is_anonymous: isAnonymous,
      created_at: new Date().toISOString(),
      profiles: {
        full_name: isAnonymous ? 'Anonymous' : 'You',
        avatar_url: isAnonymous ? 'https://i.pravatar.cc/150?u=anonymous' : 'https://i.pravatar.cc/150?u=you'
      }
    };

    setPosts([newPost, ...posts]);
    setTitle('');
    setContent('');
    setIsAnonymous(false);
    alert('Your post has been shared!');
  };

  return (
    <div style={{ fontFamily: 'sans-serif', backgroundColor: '#fafafa', minHeight: '100vh', padding: '20px' }}>
      <div style={{ maxWidth: '700px', margin: '0 auto' }}>
        <header style={{ textAlign: 'center', margin: '20px 0 40px 0' }}>
          <h1 style={{ color: '#262626', fontWeight: '600' }}>Student Feed</h1>
          <p style={{ color: '#8e8e8e' }}>Share your story. You're not alone.</p>
        </header>

        {/* Create a new post form */}
        <div style={{ ...postCardStyle, padding: '20px' }}>
          <h2 style={{ marginTop: 0, fontSize: '1.2rem', color: '#262626' }}>Create a Post</h2>
          <form onSubmit={handleCreatePost}>
            <input
              type="text"
              placeholder="What's the title?"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              style={{ width: '100%', padding: '12px', marginBottom: '10px', borderRadius: '8px', border: '1px solid #ddd', background: '#fafafa' }}
            />
            <textarea
              placeholder="Share what's on your mind..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              required
              style={{ width: '100%', minHeight: '100px', padding: '12px', marginBottom: '15px', borderRadius: '8px', border: '1px solid #ddd', background: '#fafafa' }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <label style={{color: '#555', cursor: 'pointer'}}>
                <input type="checkbox" checked={isAnonymous} onChange={(e) => setIsAnonymous(e.target.checked)} style={{marginRight: '8px'}}/>
                Post Anonymously
              </label>
              <button type="submit" className="interactive-button">Share</button>
            </div>
          </form>
        </div>

        {/* List of existing posts */}
        <div style={{marginTop: '40px'}}>
          {posts.map(post => (
            <div key={post.id} style={postCardStyle}>
              <div style={postHeaderStyle}>
                <img src={post.profiles.avatar_url} alt="avatar" style={{width: '40px', height: '40px', borderRadius: '50%', marginRight: '15px'}}/>
                <div>
                  <strong style={{color: '#262626'}}>{post.is_anonymous ? 'Anonymous' : post.profiles.full_name}</strong>
                  <p style={{fontSize: '0.8rem', color: '#8e8e8e', margin: 0}}>{new Date(post.created_at).toLocaleDateString()}</p>
                </div>
              </div>
              <div style={postContentStyle}>
                <h3 style={{marginTop: 0}}>{post.title}</h3>
                <p>{post.content}</p>
              </div>
              <div style={postActionsStyle}>
                  {/* Dummy SVG Icons for Like, Comment, Share */}
                  <svg aria-label="Like" height="24" role="img" viewBox="0 0 24 24" width="24"><path d="M16.792 3.904A4.989 4.989 0 0 1 21.5 9.122c0 3.072-2.652 4.959-6.12 8.424-3.105 3.106-3.913 3.913-3.913 3.913s-.808-.807-3.913-3.913C4.152 14.082 1.5 12.194 1.5 9.122a4.989 4.989 0 0 1 4.708-5.218 4.21 4.21 0 0 1 3.675 1.941c.84 1.175.98 1.763 1.12 1.763s.278-.588 1.118-1.763a4.21 4.21 0 0 1 3.675-1.941z" fill="none" stroke="currentColor" strokeWidth="2"></path></svg>
                  <svg aria-label="Comment" height="24" role="img" viewBox="0 0 24 24" width="24"><path d="M20.656 17.008a9.993 9.993 0 1 0-3.59 3.615L22 22Z" fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="2"></path></svg>
                  <svg aria-label="Share Post" height="24" role="img" viewBox="0 0 24 24" width="24"><path d="M22 3 9.218 10.083" fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="2"></path><path d="M11.698 20.334 22 3.001 2 3.001 9.218 10.083 11.698 20.334Z" fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="2"></path></svg>
              </div>
            </div>
          ))}
        </div>
         <div style={{ textAlign: 'center', marginTop: '30px' }}>
          <Link to="/" className="interactive-button-secondary">Back to Home</Link>
        </div>
      </div>
    </div>
  );
}