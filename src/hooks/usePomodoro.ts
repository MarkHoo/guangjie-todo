// src/hooks/usePomodoro.ts
import { useState, useEffect, useCallback } from 'react';
import { useAppStore } from '../store/useAppStore';

export type PomodoroMode = 'work' | 'shortBreak' | 'longBreak';

export default function usePomodoro() {
  const { settings } = useAppStore();
  const [timeLeft, setTimeLeft] = useState(settings.pomodoroDuration * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [mode, setMode] = useState<PomodoroMode>('work');
  const [completedPomodoros, setCompletedPomodoros] = useState(0);

  const audioRef = useCallback(() => {
    const soundFile = settings.reminderSound === 'chime' ? 'chime.mp3' : 'bell.mp3';
    return new Audio(`/sounds/${soundFile}`);
  }, [settings.reminderSound]);

  const showNotification = useCallback(async (title: string, body: string) => {
    try {
      const { Notification } = await import('@tauri-apps/api/notification');
      if (Notification.isPermissionGranted()) {
        await Notification.sendNotification({ title, body });
      } else {
        const permission = await Notification.requestPermission();
        if (permission === 'granted') {
          await Notification.sendNotification({ title, body });
        }
      }
    } catch (e) {
      console.warn('Notification failed:', e);
    }
  }, []);

  const triggerReminder = useCallback(() => {
    // 播放声音
    const audio = audioRef();
    audio.play().catch(e => console.warn('Audio play failed:', e));

    // 根据设置选择提醒方式
    if (settings.reminderType === 'notification') {
      let title = '';
      let body = '';
      if (mode === 'work') {
        title = '🍅 番茄钟结束！';
        body = '休息一下吧！';
      } else {
        title = '☕ 休息结束！';
        body = '准备开始下一个番茄钟吧！';
      }
      showNotification(title, body);
    } else {
      // 弹窗提醒（浏览器 alert，Tauri 中可用 dialog）
      import('@tauri-apps/api/dialog').then(({ message }) => {
        if (mode === 'work') {
          message('番茄钟结束！休息一下吧！', { title: '🍅 番茄钟' });
        } else {
          message('休息结束！准备开始下一个番茄钟吧！', { title: '☕ 休息结束' });
        }
      });
    }
  }, [mode, settings.reminderType, settings.reminderSound, audioRef, showNotification]);

  // 主定时器逻辑
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((t) => t - 1);
      }, 1000);
    } else if (isRunning && timeLeft === 0) {
      // 阶段结束
      triggerReminder();
      setIsRunning(false);

      // 自动切换模式
      if (mode === 'work') {
        const newPomodoros = completedPomodoros + 1;
        setCompletedPomodoros(newPomodoros);
        if (newPomodoros % 4 === 0) {
          setMode('longBreak');
          setTimeLeft(15 * 60); // 15分钟长休息
        } else {
          setMode('shortBreak');
          setTimeLeft(5 * 60); // 5分钟短休息
        }
      } else {
        setMode('work');
        setTimeLeft(settings.pomodoroDuration * 60);
      }
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRunning, timeLeft, mode, completedPomodoros, settings.pomodoroDuration, triggerReminder]);

  const start = () => setIsRunning(true);
  const pause = () => setIsRunning(false);
  const reset = () => {
    setIsRunning(false);
    setMode('work');
    setTimeLeft(settings.pomodoroDuration * 60);
    setCompletedPomodoros(0);
  };

  // 当设置中的番茄时长改变时重置
  useEffect(() => {
    if (!isRunning) {
      setTimeLeft(settings.pomodoroDuration * 60);
    }
  }, [settings.pomodoroDuration, isRunning]);

  return {
    timeLeft,
    isRunning,
    mode,
    completedPomodoros,
    start,
    pause,
    reset
  };
}