/**
 * 小程序全局配置文件
 */
const config = {
  // 本地调试地址；正式部署时替换为已备案并配置 HTTPS 的 API 域名
  // 注意：末尾不要带斜杠 /
  baseURL: 'http://127.0.0.1:8051',
  
  // 请求超时时间（毫秒）
  timeout: 15000,
  
  // 最大重试次数
  maxRetries: 1
};

export default config;

