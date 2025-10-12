// src/utils/themeUtils.ts
export const getThemeClass = (theme: string) => {
  const themes: Record<string, string> = {
    light1: 'theme-light-1',
    light2: 'theme-light-2',
    dark1: 'theme-dark-1',
    dark2: 'theme-dark-2'
  };
  return themes[theme] || 'theme-light-1';
};