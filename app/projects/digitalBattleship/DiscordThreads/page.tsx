import React from 'react';

import MessageBubble from '@/components/MessageBubble';

import { discordThread } from '@/content/projectsC/battleshipContent'


export default function ChatWindow() {
  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      {discordThread.map((msg, index) => (
        <MessageBubble
          key={index}
          text={msg.text}
          date={msg.date}
          side={msg.side}
          image={msg.image}
          video={msg.video}
        />
      ))}
    </div>
  );
};