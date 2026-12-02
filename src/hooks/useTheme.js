import { useEffect, useState } from 'react';

function getInitialTheme() {
  try {
    const savedTheme = localStorage.getItem('portfolio-theme');
    return savedTheme
      ? savedTheme === 'dark'
      : window.matchMedia('(prefers-color-scheme: dark)').matches;
  } catch {
    return false;
  }
}

export default function useTheme() {
  const [dark, setDark] = useState(getInitialTheme);
  useEffect(() => {
    const theme = dark ? 'dark' : 'light';
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch {
      // Theme still works when browser storage is unavailable.
    }
  }, [dark]);
  return [dark, setDark];
}
