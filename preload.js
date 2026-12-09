// 导入 Electron 的 contextBridge 与 ipcRenderer 模块
const { contextBridge, ipcRenderer } = require('electron');

/**
 * 通过 contextBridge 向渲染进程暴露安全的 API。
 * 渲染进程只能通过这里声明的方法与主进程通信，无法直接访问 Node.js。
 */
contextBridge.exposeInMainWorld('electronAPI', {
  /**
   * 获取当前系统平台标识
   * @returns {string} process.platform 的值，例如 win32、darwin、linux
   */
  platform: process.platform,

  /**
   * 向主进程请求应用与环境信息
   * @returns {Promise<Object>} 包含平台、Electron/Node/Chrome 版本与应用版本的对象
   */
  getAppInfo: () => ipcRenderer.invoke('app:get-info'),
});
