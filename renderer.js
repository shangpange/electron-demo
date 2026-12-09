/**
 * 从主进程获取应用信息并渲染到页面
 * @returns {Promise<void>}
 */
async function renderAppInfo() {
  const infoElement = document.getElementById('app-info');

  try {
    // 通过 preload.js 暴露的 API 调用主进程，不直接访问 Node.js
    const info = await window.electronAPI.getAppInfo();

    // 将返回的信息转换为页面上的键值对列表
    const rows = [
      ['系统平台', info.platform],
      ['Electron 版本', info.electronVersion],
      ['Node.js 版本', info.nodeVersion],
      ['Chrome 版本', info.chromeVersion],
      ['应用版本', info.appVersion],
    ];

    infoElement.innerHTML = rows
      .map(([label, value]) => `<div class="row"><dt>${label}</dt><dd>${value}</dd></div>`)
      .join('');
  } catch (error) {
    // 通信失败时展示错误信息，避免页面空白
    infoElement.innerHTML = `<div class="row"><dt>获取失败</dt><dd>${error.message}</dd></div>`;
  }
}

// 页面加载完成后首次渲染信息
window.addEventListener('DOMContentLoaded', renderAppInfo);

// 点击刷新按钮时重新获取信息
document.getElementById('refresh-btn').addEventListener('click', renderAppInfo);
