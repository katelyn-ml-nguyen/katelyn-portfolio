import React from 'react';

import { MessageProps } from '@/types/types'

const MessageBubble: React.FC<MessageProps> = ({ subtitle, text, date, side = 'right', image, video }) => {
  return (
    <div className={`message-row ${side}`}>
      <div className={`bubble ${side}`}>
        <span className="message-date">{date}</span>
        <strong className="message-subtitle">{subtitle}</strong>
        {image && <img src={image} alt="attachment" className="message-image" />}
        {text && <p className="message-text">{text}</p>}
        {video && (
            <video controls className="message-video">
                <source src={video} type="video/mp4" />
                Your browser does not support the video tag.
            </video>
)}

      </div>
    </div>
  );
};

export default MessageBubble;
