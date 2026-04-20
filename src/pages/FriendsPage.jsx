import React, { useState } from 'react';
import useInfiniteScroll from '../hooks/useInfiniteScroll';
import { friends } from '../data/mockData';
import './FriendsPage.css';

const FriendsPage = () => {
  const { displayedItems, hasMore } = useInfiniteScroll(friends, 5);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredFriends = displayedItems.filter(friend =>
    friend.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="page-container friends-page">
      <div className="page-header">
        <h1>好友列表</h1>
        <p className="page-description">管理您的好友和聊天</p>
      </div>
      
      <div className="friends-header">
        <div className="search-box">
          <input
            type="text"
            placeholder="搜索好友..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          <span className="search-icon">🔍</span>
        </div>
        <div className="friends-count">
          <span>共 {friends.length} 位好友</span>
        </div>
      </div>
      
      <div className="friends-list">
        {filteredFriends.map((friend) => (
          <div key={friend.id} className="friend-card">
            <div className="friend-avatar-wrapper">
              <img 
                src={friend.avatar} 
                alt={friend.name} 
                className="friend-avatar"
              />
              <span className={`status-indicator ${friend.status}`}></span>
            </div>
            
            <div className="friend-info">
              <div className="friend-header">
                <h3 className="friend-name">{friend.name}</h3>
                <span className={`status-text ${friend.status}`}>
                  {friend.status === 'online' ? '在线' : '离线'}
                </span>
              </div>
              <p className="last-message">{friend.lastMessage}</p>
            </div>
            
            <div className="friend-actions">
              <button className="action-btn chat-btn">💬 聊天</button>
              <button className="action-btn profile-btn">👤 资料</button>
            </div>
          </div>
        ))}
      </div>
      
      {filteredFriends.length === 0 && searchTerm && (
        <div className="no-results">
          <p>没有找到匹配的好友</p>
        </div>
      )}
      
      {!hasMore && filteredFriends.length > 0 && !searchTerm && (
        <div className="no-more-data">
          <p>没有更多好友了</p>
        </div>
      )}
    </div>
  );
};

export default FriendsPage;
