#!/usr/bin/env node

import { Command } from 'commander';
import { log } from './src/utils.js';
import { fetchFiles } from './src/fetchFiles.js';
import { deleteFiles } from './src/deleteFiles.js';

const program = new Command();

program
  .name('wangpan')
  .description('夸克网盘资源管理工具')
  .version('1.0.0');

// 获取网盘资源命令
program
  .command('fetch')
  .description('获取网盘资源并保存到CSV文件')
  .option('-o, --output <file>', '输出CSV文件路径', './quark_files.csv')
  .option('-d, --delay <ms>', '请求间隔延迟（毫秒）', '1000')
  .option('-m, --max-pages <number>', '最大获取页数', '100')
  .action(async (options) => {
    try {
      await fetchFiles(options);
    } catch (error) {
      log(`获取文件失败: ${error.message}`, 'error');
      process.exit(1);
    }
  });

// 删除文件命令
program
  .command('delete')
  .description('批量删除夸克网盘文件')
  .option('-f, --file <csv>', '包含文件信息的CSV文件路径', './quark_files.csv')
  .option('-k, --keep <extensions>', '要保留的文件扩展名，用逗号分隔（如：pdf,doc,docx）', '')
  .option('-d, --delay <ms>', '删除请求间隔延迟（毫秒）', '2000')
  .option('--dry-run', '仅显示将要删除的文件，不实际删除', false)
  .option('--batch-size <number>', '批量删除的文件数量', '10')
  .action(async (options) => {
    try {
      await deleteFiles(options);
    } catch (error) {
      log(`删除文件失败: ${error.message}`, 'error');
      process.exit(1);
    }
  });

// 显示帮助信息
program
  .command('help')
  .description('显示帮助信息')
  .action(() => {
    log('夸克网盘资源管理工具', 'info');
    log('', 'info');
    log('使用方法:', 'info');
    log('  wangpan fetch    获取网盘资源并保存到CSV', 'info');
    log('  wangpan delete   批量删除文件', 'info');
    log('  wangpan help     显示此帮助信息', 'info');
  });

// 如果没有提供命令，显示帮助
if (process.argv.length === 2) {
  program.help();
}

program.parse();
