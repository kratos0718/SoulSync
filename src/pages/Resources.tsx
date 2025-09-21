// src/pages/Profile.tsx

import React, { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { Link } from 'react-router-dom';

// Placeholder data for friends
const friends = [
  { name: 'Rohan Sharma', avatar: 'https://i.pravatar.cc/150?img=1' },
  { name: 'Priya Patel', avatar: 'https://i.pravatar.cc/150?img=2' },
  { name: 'Amit Singh', avatar: 'https://i.pravatar.cc/150?img=3' },
];

export default function ProfilePage() {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);

      if (user) {
        // Updated to use your 'profiles' table and 'user_id' column
        const { data, error } = await supabase
          .from('profiles')
          .select('*')
          .eq('user_id', user.id)
          .single();
        if (data) setProfile(data);
      }
    };
    fetchProfile();
  }, []);

  if (!profile) return <div>Loading...</div>;

  return (
    <div style={{ fontFamily: 'sans-serif', backgroundColor: '#f0f4f8', minHeight: '100vh', padding: '40px' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        {/* Profile Header */}
        <div style={{ display: 'flex', alignItems: 'center', backgroundColor: 'white', padding: '30px', borderRadius: '15px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', marginBottom: '30px' }}>
          <img src={profile.avatar_url || 'https://i.pravatar.cc/150?img=4'} alt="User Avatar" style={{ width: '100px', height: '100px', borderRadius: '50%', marginRight: '30px' }} />
          <div>
            <h1 style={{ margin: 0, color: '#004d40' }}>{profile.full_name || 'User Name'}</h1>
            <p style={{ margin: '5px 0 0 0', color: '#00796b' }}>Academic Year: {profile.academic_year || 'Not Set'}</p>
            <p style={{ margin: '5px 0 0 0', color: '#555' }}>{user.email}</p>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '30px' }}>
          {/* Left Column */}
          <div>
            {/* Privacy Settings */}
            <div className="feature-card">
              <h3>Privacy Settings</h3>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '15px 0' }}>
                <label>Enable daily notifications</label>
                {/* We use profile.daily_notifications to match your table */}
                <input type="checkbox" defaultChecked={profile.daily_notifications} style={{ transform: 'scale(1.5)' }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <label>Show my profile to others</label>
                <input type="checkbox" defaultChecked style={{ transform: 'scale(1.5)' }} />
              </div>
            </div>
            
            {/* Motivational Quote */}
            <div className="feature-card" style={{ marginTop: '30px', textAlign: 'center' }}>
              <h3 style={{ color: '#004d40' }}>Quote of the Day</h3>
              <p style={{ fontStyle: 'italic', fontSize: '1.1rem', color: '#00796b' }}>"The journey of a thousand miles begins with a single step."</p>
            </div>
          </div>

          {/* Right Column (Friends) */}
          <div className="feature-card">
            <h3>Connect with Friends</h3>
            {friends.map(friend => (
              <div key={friend.name} style={{ display: 'flex', alignItems: 'center', marginBottom: '15px' }}>
                <img src={friend.avatar} alt={friend.name} style={{ width: '40px', height: '40px', borderRadius: '50%', marginRight: '15px' }} />
                <span>{friend.name}</span>
              </div>
            ))}
          </div>
        </div>
        <div style={{ textAlign: 'center', marginTop: '30px' }}>
          <Link to="/" className="interactive-button-secondary">Back to Home</Link>
        </div>
      </div>
    </div>
  );
}