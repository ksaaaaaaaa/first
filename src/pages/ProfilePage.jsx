import React from 'react';
import { userInfo } from '../data/mockData';
import './ProfilePage.css';

const ProfilePage = () => {
  return (
    <div className="page-container profile-page">
      <div className="page-header">
        <h1>用户信息</h1>
        <p className="page-description">查看和编辑个人信息</p>
      </div>
      
      <div className="profile-card">
        <div className="profile-header">
          <div className="avatar-section">
            <img 
              src={userInfo.avatar} 
              alt={userInfo.username} 
              className="profile-avatar"
            />
            <div className="profile-actions">
              <button className="edit-btn">编辑资料</button>
              <button className="settings-btn">设置</button>
            </div>
          </div>
          
          <div className="profile-info">
            <h2 className="username">{userInfo.username}</h2>
            <p className="bio">{userInfo.bio}</p>
            <div className="meta-info">
              <span className="location">📍 {userInfo.location}</span>
              <span className="join-date">📅 加入于 {userInfo.joinDate}</span>
              <span className="email">📧 {userInfo.email}</span>
            </div>
          </div>
        </div>
        
        <div className="profile-stats">
          <div className="stat-card">
            <span className="stat-number">{userInfo.following}</span>
            <span className="stat-label">关注</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">{userInfo.followers}</span>
            <span className="stat-label">粉丝</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">{userInfo.posts}</span>
            <span className="stat-label">帖子</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">{userInfo.likes}</span>
            <span className="stat-label">获赞</span>
          </div>
        </div>
      </div>
      
      <div className="recent-activity">
        <h3 className="section-title">最近动态</h3>
        <div className="activity-list">
          <div className="activity-item">
            <span className="activity-icon">💬</span>
            <div className="activity-content">
              <p>发布了新话题：《前端开发最佳实践》</p>
              <span className="activity-time">2小时前</span>
            </div>
          </div>
          <div className="activity-item">
            <span className="activity-icon">❤️</span>
            <div className="activity-content">
              <p>点赞了视频：《React 18 新特性讲解》</p>
              <span className="activity-time">5小时前</span>
            </div>
          </div>
          <div className="activity-item">
            <span className="activity-icon">👥</span>
            <div className="activity-content">
              <p>关注了新用户：张三</p>
              <span className="activity-time">1天前</span>
            </div>
          </div>
          <div className="activity-item">
            <span className="activity-icon">🎬</span>
            <div className="activity-content">
              <p>分享了视频：《Vue 3 组合式 API 实战》</p>
              <span className="activity-time">2天前</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
