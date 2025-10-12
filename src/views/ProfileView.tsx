// src/views/ProfileView.tsx
import { useState } from 'react';
import { useAppStore } from '../store/useAppStore';
import i18n from '../i18n/i18n';

export default function ProfileView() {
  const { settings, updateSettings } = useAppStore();
  const [profile, setProfile] = useState({
    nickname: '用户123',
    avatar: '',
    phone: '',
    email: 'user@example.com',
    bio: '拾光而上，有序人生。'
  });

  const handleLanguageChange = (lang: 'en' | 'zh-CN' | 'zh-TW') => {
    i18n.changeLanguage(lang);
    updateSettings({ language: lang });
  };

  const handleThemeChange = (theme: 'light1' | 'light2' | 'dark1' | 'dark2') => {
    updateSettings({ theme });
  };

  const handleWeekStartChange = (start: 0 | 1) => {
    updateSettings({ weekStartsOn: start });
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">👤 个人设置</h1>

      <div className="space-y-6">
        {/* 昵称 */}
        <div>
          <label className="block mb-2">昵称</label>
          <input
            type="text"
            value={profile.nickname}
            onChange={(e) => setProfile({ ...profile, nickname: e.target.value })}
            className="w-full p-2 border rounded"
          />
        </div>

        {/* 头像（简化） */}
        <div>
          <label className="block mb-2">头像</label>
          <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center">
            👤
          </div>
          <button className="mt-2 text-blue-500">更换头像</button>
        </div>

        {/* 邮箱 */}
        <div>
          <label className="block mb-2">邮箱</label>
          <input
            type="email"
            value={profile.email}
            onChange={(e) => setProfile({ ...profile, email: e.target.value })}
            className="w-full p-2 border rounded"
          />
        </div>

        {/* 个性签名 */}
        <div>
          <label className="block mb-2">个性签名</label>
          <textarea
            value={profile.bio}
            onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
            className="w-full p-2 border rounded"
            rows={3}
          />
        </div>

        {/* 语言 */}
        <div>
          <label className="block mb-2">语言</label>
          <select
            value={settings.language}
            onChange={(e) => handleLanguageChange(e.target.value as any)}
            className="p-2 border rounded"
          >
            <option value="en">English</option>
            <option value="zh-CN">简体中文</option>
            <option value="zh-TW">繁體中文</option>
          </select>
        </div>

        {/* 主题 */}
        <div>
          <label className="block mb-2">主题</label>
          <div className="flex gap-2">
            {(['light1', 'light2', 'dark1', 'dark2'] as const).map((theme) => (
              <button
                key={theme}
                onClick={() => handleThemeChange(theme)}
                className={`px-3 py-1 rounded ${
                  settings.theme === theme ? 'bg-blue-500 text-white' : 'bg-gray-200 dark:bg-gray-700'
                }`}
              >
                {theme}
              </button>
            ))}
          </div>
        </div>

        {/* 每周起始日 */}
        <div>
          <label className="block mb-2">每周起始日</label>
          <div className="flex gap-4">
            <label>
              <input
                type="radio"
                checked={settings.weekStartsOn === 0}
                onChange={() => handleWeekStartChange(0)}
              />
              周日
            </label>
            <label>
              <input
                type="radio"
                checked={settings.weekStartsOn === 1}
                onChange={() => handleWeekStartChange(1)}
              />
              周一
            </label>
          </div>
        </div>

        {/* 同步与更新 */}
        <div className="space-y-4">
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={settings.autoSync}
              onChange={(e) => updateSettings({ autoSync: e.target.checked })}
              className="mr-2"
            />
            开启云同步
          </label>
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={settings.autoUpdate}
              onChange={(e) => updateSettings({ autoUpdate: e.target.checked })}
              className="mr-2"
            />
            自动检查更新
          </label>
        </div>

        <button className="px-4 py-2 bg-blue-500 text-white rounded">保存设置</button>
      </div>
    </div>
  );
}