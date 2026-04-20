import React from 'react';
import useInfiniteScroll from '../hooks/useInfiniteScroll';
import { videos } from '../data/mockData';
import './VideosPage.css';

const VideosPage = () => {
  const { displayedItems, hasMore } = useInfiniteScroll(videos, 6);

  return (
    <div className="page-container videos-page">
      <div className="page-header">
        <h1>短视频</h1>
        <p className="page-description">发现精彩视频内容</p>
      </div>
      
      <div className="videos-grid">
        {displayedItems.map((video) => (
          <div key={video.id} className="video-card">
            <div className="video-thumbnail">
              <img src={video.thumbnail} alt={video.title} />
              <span className="video-duration">{video.duration}</span>
            </div>
            <div className="video-info">
              <h3 className="video-title">{video.title}</h3>
              <div className="video-meta">
                <span className="video-author">{video.author}</span>
                <span className="video-views">👁️ {video.views.toLocaleString()}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {!hasMore && displayedItems.length > 0 && (
        <div className="no-more-data">
          <p>没有更多视频了</p>
        </div>
      )}
    </div>
  );
};

export default VideosPage;
