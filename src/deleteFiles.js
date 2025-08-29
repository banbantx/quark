#!/usr/bin/env node

import axios from 'axios';
import { Command } from 'commander';
import { CONFIG, getDeleteParams } from './config.js';
import { shouldKeepFile, log, delay } from './utils.js';
import fs from 'fs';
import { parse } from 'csv-parse/sync';

// 创建命令行程序
const program = new Command();

program
  .name('delete-files')
  .description('批量删除夸克网盘文件')
  .option('-f, --file <csv>', '包含文件信息的CSV文件路径', CONFIG.OUTPUT_FILE)
  .option('-k, --keep <extensions>', '要保留的文件扩展名，用逗号分隔（如：pdf,doc,docx）', '')
  .option('-d, --delay <ms>', '删除请求间隔延迟（毫秒）', '2000')
  .option('--dry-run', '仅显示将要删除的文件，不实际删除', false)
  .option('--batch-size <number>', '批量删除的文件数量', '10');

// 如果直接运行此文件，则解析参数
if (import.meta.url === `file://${process.argv[1]}`) {
  program.parse();
}

// 获取选项的函数
function getOptions() {
  if (import.meta.url === `file://${process.argv[1]}`) {
    // 直接运行时，从命令行获取参数
    return program.opts();
  } else {
    // 作为模块导入时，从 process.argv 中解析参数
    const args = process.argv.slice(2);

    const options = {
      file: CONFIG.OUTPUT_FILE,
      keep: '',
      delay: '2000',
      dryRun: false,
      batchSize: '10'
    };

    // 解析命令行参数
    for (let i = 0; i < args.length; i++) {
      const arg = args[i];
      switch (arg) {
        case '-f':
        case '--file':
          options.file = args[++i] || CONFIG.OUTPUT_FILE;
          break;
        case '-k':
        case '--keep':
          options.keep = args[++i] || '';
          break;
        case '-d':
        case '--delay':
          options.delay = args[++i] || '2000';
          break;
        case '--dry-run':
          options.dryRun = true;
          break;
        case '--batch-size':
          options.batchSize = args[++i] || '10';
          break;
      }
    }

    return options;
  }
}

/**
 * 读取CSV文件
 * @param {string} filePath - CSV文件路径
 * @returns {Array} 文件数组
 */
function readCsvFile(filePath) {
  try {
    if (!fs.existsSync(filePath)) {
      throw new Error(`CSV文件不存在: ${filePath}`);
    }

    const fileContent = fs.readFileSync(filePath, 'utf8');
    const records = parse(fileContent, {
      columns: true,
      skip_empty_lines: true
    });

    log(`成功读取CSV文件，包含 ${records.length} 个文件`, 'success');
    return records;
  } catch (error) {
    log(`读取CSV文件失败: ${error.message}`, 'error');
    throw error;
  }
}

/**
 * 过滤要删除的文件
 * @param {Array} files - 文件数组
 * @param {string} keepExtensions - 要保留的文件扩展名
 * @returns {Object} 过滤结果
 */
function filterFilesForDeletion(files, keepExtensions) {
  const keepExts = keepExtensions ? keepExtensions.split(',').map(ext => ext.trim().toLowerCase()) : [];

  const toDelete = [];
  const toKeep = [];

  for (const file of files) {
    if (shouldKeepFile(file.文件名, keepExts)) {
      toKeep.push(file);
    } else {
      toDelete.push(file);
    }
  }

  return { toDelete, toKeep, keepExts };
}

/**
 * 批量删除文件
 * @param {Array} fileIds - 要删除的文件ID数组
 * @param {number} batchSize - 批量大小
 * @param {number} delayMs - 延迟时间
 * @param {boolean} dryRun - 是否为试运行
 * @returns {Promise<Object>} 删除结果
 */
async function deleteFilesInBatches(fileIds, batchSize, delayMs, dryRun) {
  const results = {
    success: 0,
    failed: 0,
    errors: []
  };

  if (dryRun) {
    log(`试运行模式：将删除 ${fileIds.length} 个文件`, 'warning');
    return results;
  }

  // 分批处理
  for (let i = 0; i < fileIds.length; i += batchSize) {
    const batch = fileIds.slice(i, i + batchSize);
    const batchNumber = Math.floor(i / batchSize) + 1;
    const totalBatches = Math.ceil(fileIds.length / batchSize);

    log(`正在删除第 ${batchNumber}/${totalBatches} 批，包含 ${batch.length} 个文件...`, 'info');
    try {
      const params = getDeleteParams(batch);
      const response = await axios.post(`${CONFIG.BASE_URL}${CONFIG.DELETE_FILES_URL}`, params, {
        headers: {
          ...CONFIG.HEADERS,
          'content-type': 'application/json',
          'cookie': CONFIG.COOKIE
        }
      });
      if (response.data && response.data.status === 200) {
        results.success += batch.length;
        log(`第 ${batchNumber} 批删除成功`, 'success');
      } else {
        results.failed += batch.length;
        const errorMsg = response.data?.message || '未知错误';
        results.errors.push(`第 ${batchNumber} 批: ${errorMsg}`);
        log(`第 ${batchNumber} 批删除失败: ${errorMsg}`, 'error');
      }

    } catch (error) {
      if (error.response.data.message.includes('文件已经删除'))  {
        results.success += batch.length;
        log(`第 ${batchNumber} 批删除成功`, 'success');
      }else {
        results.failed += batch.length;
        const errorMsg = error.response?.data?.message || error.message;
        results.errors.push(`第 ${batchNumber} 批: ${errorMsg}`);
        log(`第 ${batchNumber} 批删除失败: ${errorMsg}`, 'error');
      }
    }

    // 添加延迟（除了最后一批）
    if (i + batchSize < fileIds.length) {
      await delay(delayMs);
    }
  }

  return results;
}

/**
 * 主函数：批量删除文件
 */
async function main() {
  try {
    const options = getOptions();
    log('开始批量删除文件...', 'info');

    // 读取CSV文件
    const files = readCsvFile(options.file);
    // 过滤文件
    const { toDelete, toKeep, keepExts } = filterFilesForDeletion(files, options.keep);

    log(`文件过滤结果:`, 'info');
    log(`- 总文件数: ${files.length}`, 'info');
    log(`- 将删除: ${toDelete.length}`, 'info');
    log(`- 将保留: ${toKeep.length}`, 'info');

    if (keepExts.length > 0) {
      log(`- 保留格式: ${keepExts.join(', ')}`, 'info');
    }

    if (toDelete.length === 0) {
      log('没有需要删除的文件', 'warning');
      return;
    }

    // 显示将要删除的文件（前20个）
    if (toDelete.length <= 20) {
      log('将要删除的文件:', 'warning');
      toDelete.forEach(file => {
        log(`  - ${file.文件名} (${file.fid})`, 'warning');
      });
    } else {
      log('将要删除的文件（前20个）:', 'warning');
      toDelete.slice(0, 20).forEach(file => {
        log(`  - ${file.文件名} (${file.fid})`, 'warning');
      });
      log(`  ... 还有 ${toDelete.length - 20} 个文件`, 'warning');
    }

    // 确认删除
    if (!options.dryRun) {
      const readline = await import('readline');
      const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
      });

      const answer = await new Promise((resolve) => {
        rl.question('确认删除这些文件吗？(y/N): ', resolve);
      });
      rl.close();

      if (answer.toLowerCase() !== 'y' && answer.toLowerCase() !== 'yes') {
        log('操作已取消', 'warning');
        return;
      }
    }

    // 执行删除
    const fileIds = toDelete.map(file => file.fid);
    const batchSize = parseInt(options.batchSize);
    const delayMs = parseInt(options.delay);

    const results = await deleteFilesInBatches(fileIds, batchSize, delayMs, options.dryRun);

    // 显示结果
    if (options.dryRun) {
      log('试运行完成，没有实际删除文件', 'success');
    } else {
      log('删除操作完成', 'success');
      log(`- 成功: ${results.success}`, 'success');
      log(`- 失败: ${results.failed}`, results.failed > 0 ? 'error' : 'success');

      if (results.errors.length > 0) {
        log('错误详情:', 'error');
        results.errors.forEach(error => log(`  - ${error}`, 'error'));
      }
    }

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

export { main as deleteFiles };
