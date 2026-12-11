// Bridge between the page and the desktop shell: only the Google sign-in for the Drive sync.
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('deepchessDesktop', {
  googleAvailable: () => ipcRenderer.invoke('google-available'),
  googleAuthorize: (interactive) => ipcRenderer.invoke('google-authorize', !!interactive),
  googleSignOut: () => ipcRenderer.invoke('google-sign-out'),
});
