import React from 'react';
import useInfiniteScroll from '../hooks/useInfiniteScroll';
import { topics } from '../data/mockData';
import './TopicsPage.css';

const TopicsPage = () => {
  const { displayedItems, hasMore } = useInfiniteScroll(topics, 4);

  return (
    <div className="page-container topics-page">
      <div className="page-header">
        <h1>话题广场</h1>
        <p className="page-description">发现热门话题，参与讨论</p>
      </div>
      
      <div className="topics-list">
        {displayedItems.map((topic) => (
          <div key={topic.id} className="topic-card">
            <div className="topic-content">
              <h3 className="topic-title">{topic.title}</h3>
              <p className="topic-author">作者: {topic.author}</p>
            </div>
            <div className="topic-stats">
              <div className="stat-item">
                <span className="stat-icon">👁️</span>
                <span className="stat-value">{topic.views}</span>
              </div>
              <div className="stat-item">
                <span className="stat-icon">❤️</span>
                <span className="stat-value">{topic.likes}</span>
              </div>
              <div className="stat-item">
                <span className="stat-icon">💬</span>
                <span className="stat-value">{topic.comments}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {!hasMore && displayedItems.length > 0 && (
        <div className="no-more-data">
          <p>没有更多话题了</p>
        </div>
      )}
    </div>
  );
};

export default TopicsPage;
