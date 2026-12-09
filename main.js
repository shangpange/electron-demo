// 导入 Electron 主进程模块
const { app, BrowserWindow, ipcMain } = require('electron');
// 导入 Node.js 路径模块，用于处理跨平台文件路径
const path = require('node:path');

/**
 * 创建应用主窗口
 * @returns {BrowserWindow} 创建的主窗口实例
 */
function createWindow() {
  // 创建浏览器窗口，配置安全相关的 WebPreferences
  const win = new BrowserWindow({
    width: 900,
    height: 640,
    webPreferences: {
      // 预加载脚本：在渲染页面加载前注入安全的 API
      preload: path.join(__dirname, 'preload.js'),
      // 关闭渲染进程的 Node.js 集成，提升安全性
      nodeIntegration: false,
      // 开启上下文隔离，渲染进程与预加载脚本运行在独立上下文
      contextIsolation: true,
    },
  });

  // 默认加载指定的外部站点首页
  win.loadURL('https://www.yiankb.com/healthTCM/homePage');

  // 开发阶段可打开开发者工具（按需取消注释）
  // win.webContents.openDevTools();

  return win;
}

/**
 * 注册 IPC 处理器，向渲染进程提供应用与环境信息
 */
function registerIpcHandlers() {
  // handle 对应渲染进程的 invoke，返回 Promise 结果
  ipcMain.handle('app:get-info', () => ({
    platform: process.platform,
    electronVersion: process.versions.electron,
    nodeVersion: process.versions.node,
    chromeVersion: process.versions.chrome,
    appVersion: app.getVersion(),
  }));
}

// 应用就绪后创建窗口并注册 IPC 处理器
app.whenReady().then(() => {
  registerIpcHandlers();
  createWindow();

  // macOS 下点击 Dock 图标且没有窗口时重新创建窗口
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

// 除 macOS 外，关闭所有窗口时退出应用
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
