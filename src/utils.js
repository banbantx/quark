// 工具函数

/**
 * 将毫秒时间戳格式化为 年-月-日 时:分:秒 格式
 * @param {number} timestamp - 毫秒时间戳
 * @returns {string} 格式化后的时间字符串
 */
export function formatTimestamp(timestamp) {
  const date = new Date(parseInt(timestamp));
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const seconds = String(date.getSeconds()).padStart(2, '0');

  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
}

/**
 * 检查两个文件是否相同（基于文件名和创建时间）
 * @param {Object} file1 - 文件对象1
 * @param {Object} file2 - 文件对象2
 * @returns {boolean} 是否相同
 */
export function isSameFile(file1, file2) {
  return file1.file_name === file2.file_name &&
         file1.l_created_at === file2.l_created_at;
}

/**
 * 从文件名中提取文件扩展名
 * @param {string} fileName - 文件名
 * @returns {string} 文件扩展名（不包含点）
 */
export function getFileExtension(fileName) {
  const lastDotIndex = fileName.lastIndexOf('.');
  if (lastDotIndex === -1) return '';
  return fileName.substring(lastDotIndex + 1).toLowerCase();
}

/**
 * 检查文件是否应该保留（基于扩展名）
 * @param {string} fileName - 文件名
 * @param {Array<string>} keepExtensions - 要保留的文件扩展名数组
 * @returns {boolean} 是否应该保留
 */
export function shouldKeepFile(fileName, keepExtensions) {
  if (!keepExtensions || keepExtensions.length === 0) {
    return true; // 如果没有指定保留格式，则保留所有文件
  }

  const extension = getFileExtension(fileName);
  return keepExtensions.includes(extension);
}

/**
 * 延迟执行函数
 * @param {number} ms - 延迟毫秒数
 * @returns {Promise} Promise对象
 */
export function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * 打印带颜色的日志
 * @param {string} message - 日志消息
 * @param {string} color - 颜色类型 ('success', 'error', 'warning', 'info')
 */
export function log(message, color = 'info') {
  const colors = {
    success: '\x1b[32m', // 绿色
    error: '\x1b[31m',   // 红色
    warning: '\x1b[33m', // 黄色
    info: '\x1b[36m'     // 青色
  };
  const reset = '\x1b[0m';

  const timestamp = new Date().toLocaleTimeString();
  console.log(`${colors[color]}[${timestamp}] ${message}${reset}`);
}
