#!/usr/bin/env node

import axios from 'axios';
import { createObjectCsvWriter } from 'csv-writer';
import { Command } from 'commander';
import { CONFIG, getFetchParams } from './config.js';
import { formatTimestamp, isSameFile, log, delay } from './utils.js';

// 创建命令行程序
const program = new Command();

program
  .name('fetch-files')
  .description('获取夸克网盘资源并保存到CSV文件')
  .option('-o, --output <file>', '输出CSV文件路径', CONFIG.OUTPUT_FILE)
  .option('-d, --delay <ms>', '请求间隔延迟（毫秒）', '1000')
  .option('-m, --max-pages <number>', '最大获取页数', '100');

// 获取选项的函数
function getOptions() {
  if (import.meta.url === `file://${process.argv[1]}`) {
    // 直接运行时，从命令行获取参数
    return program.opts();
  } else {
    // 作为模块导入时，返回默认值
    return {
      output: CONFIG.OUTPUT_FILE,
      delay: '1000',
      maxPages: '100'
    };
  }
}

/**
 * 获取单页文件列表
 * @param {number} page - 页码
 * @returns {Promise<Object>} 响应数据
 */
async function fetchPage(page) {
  try {
    const params = getFetchParams(page);
    const response = await axios.get(`${CONFIG.BASE_URL}${CONFIG.FETCH_FILES_URL}`, {
      params,
      headers: {
        ...CONFIG.HEADERS,
        'cookie': CONFIG.COOKIE
      }
    });

    return response.data;
  } catch (error) {
    log(`获取第 ${page} 页失败: ${error.message}`, 'error');
    throw error;
  }
}

/**
 * 处理文件数据，转换为CSV格式
 * @param {Array} files - 文件数组
 * @returns {Array} 处理后的文件数组
 */
function processFiles(files) {
  return files.map(file => ({
    fid: file.fid,
    fileName: file.file_name,
    createdAt: formatTimestamp(file.l_created_at)
  }));
}

/**
 * 检查是否有重复文件
 * @param {Array} existingFiles - 已存在的文件数组
 * @param {Array} newFiles - 新获取的文件数组
 * @returns {boolean} 是否有重复
 */
function hasDuplicateFiles(existingFiles, newFiles) {
  for (const newFile of newFiles) {
    for (const existingFile of existingFiles) {
      if (isSameFile(newFile, existingFile)) {
        return true;
      }
    }
  }
  return false;
}

/**
 * 主函数：获取所有文件并保存到CSV
 */
async function main() {
  try {
    const options = getOptions();
    log('开始获取夸克网盘资源...', 'info');

    // 创建CSV写入器
    const csvWriter = createObjectCsvWriter({
      path: options.output,
      header: [
        { id: 'fid', title: 'fid' },
        { id: 'fileName', title: '文件名' },
        { id: 'createdAt', title: '创建时间' }
      ],
      encoding: 'utf8'
    });

    let allFiles = [];
    let currentPage = 1;
    let hasDuplicates = false;
    const maxPages = parseInt(options.maxPages);
    const delayMs = parseInt(options.delay);

    log(`最大获取页数: ${maxPages}, 请求间隔: ${delayMs}ms`, 'info');

    while (currentPage <= maxPages && !hasDuplicates) {
      log(`正在获取第 ${currentPage} 页...`, 'info');

      try {
        const response = await fetchPage(currentPage);
        const files = response.data?.list || [];

        if (files.length === 0) {
          log(`第 ${currentPage} 页没有数据，停止获取`, 'warning');
          break;
        }

        log(`第 ${currentPage} 页获取到 ${files.length} 个文件`, 'success');

        // 检查是否有重复文件
        if (allFiles.length > 0 && hasDuplicateFiles(allFiles, files)) {
          log(`检测到重复文件，停止获取`, 'warning');
          hasDuplicates = true;
          break;
        }

        // 添加新文件到总列表
        allFiles = allFiles.concat(files);

        // 如果不是最后一页，添加延迟
        if (currentPage < maxPages && !hasDuplicates) {
          await delay(delayMs);
        }

        currentPage++;

      } catch (error) {
        log(`获取第 ${currentPage} 页失败，跳过: ${error.message}`, 'error');
        currentPage++;
        continue;
      }
    }

    if (allFiles.length === 0) {
      log('没有获取到任何文件', 'warning');
      return;
    }

    // 处理文件数据
    const processedFiles = processFiles(allFiles);

    // 写入CSV文件
    log(`开始写入 ${processedFiles.length} 个文件到CSV...`, 'info');
    await csvWriter.writeRecords(processedFiles);

    log(`成功保存 ${processedFiles.length} 个文件到 ${options.output}`, 'success');
    log(`总共获取了 ${currentPage - 1} 页数据`, 'info');

  } catch (error) {
    log(`程序执行失败: ${error.message}`, 'error');
    process.exit(1);
  }
}

// 如果直接运行此文件，则执行主函数
if (import.meta.url === `file://${process.argv[1]}`) {
  program.parse();
  main();
}

export { main as fetchFiles };
