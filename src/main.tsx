// src/main.tsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';
import { appDataDir, join } from '@tauri-apps/api/path';
import { createDir } from '@tauri-apps/api/fs';

// 初始化应用数据目录
const initAppData = async () => {
  try {
    const appData = await appDataDir();
    const dirPath = await join(appData, 'guangjie-todo');
    await createDir(dirPath, { recursive: true });
  } catch (e) {
    console.warn('Failed to init app data dir', e);
  }
};

initAppData();

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);