import { defineStore } from 'pinia';

export const useUserPreferencesStore = defineStore('preferences', {
  state: () => ({
    theme: 'light' as 'light' | 'dark',
    fontSize: 16,
    language: 'en',
  }),
  actions: {
    setTheme(theme: 'light' | 'dark') {
      this.theme = theme;
      localStorage.setItem('theme', theme);
    },
    setFontSize(size: number) {
      this.fontSize = size;
      localStorage.setItem('fontSize', size.toString());
    },
  },
});
