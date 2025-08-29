# 夸克网盘资源管理工具使用说明

## 功能概述

本工具提供两个主要功能：
1. **获取网盘资源**：分页获取夸克网盘中的文档文件，保存到本地CSV文件
2. **批量删除文件**：支持指定格式保留，批量删除不需要的文件

## 安装依赖

```bash
npm install
```

## 使用方法

### 1. 获取网盘资源

```bash
# 基本用法
npm run fetch

# 指定输出文件
npm run fetch -- -o ./my_files.csv

# 设置请求间隔和最大页数
npm run fetch -- -d 2000 -m 50
```

**参数说明：**
- `-o, --output <file>`: 输出CSV文件路径（默认：./quark_files.csv）
- `-d, --delay <ms>`: 请求间隔延迟，单位毫秒（默认：1000ms）
- `-m, --max-pages <number>`: 最大获取页数（默认：100）

### 2. 批量删除文件

```bash
# 基本用法（删除所有文件）
npm run delete

# 保留指定格式的文件
npm run delete -- -k "pdf,doc,docx"

# 试运行模式（不实际删除）
npm run delete -- --dry-run

# 自定义批量大小和延迟
npm run delete -- --batch-size 5 -d 3000

# 通过主程序（推荐，参数传递可靠）
node index.js delete -k "pdf,doc,docx" --dry-run
node index.js delete -f ./my_files.csv -k "epub" --dry-run

# 或者直接运行脚本（也支持）
node src/deleteFiles.js -k "epub" --dry-run
```

**参数说明：**
- `-f, --file <csv>`: 包含文件信息的CSV文件路径（默认：./quark_files.csv）
- `-k, --keep <extensions>`: 要保留的文件扩展名，用逗号分隔
- `-d, --delay <ms>`: 删除请求间隔延迟，单位毫秒（默认：2000ms）
- `--dry-run`: 仅显示将要删除的文件，不实际删除
- `--batch-size <number>`: 批量删除的文件数量（默认：10）

### 3. 使用主程序

```bash
# 显示帮助
node index.js help

# 获取文件
node index.js fetch

# 删除文件
node index.js delete
```

## 配置文件

在使用前，需要更新 `src/config.js` 文件中的 Cookie 信息：

1. 登录夸克网盘网页版
2. 打开浏览器开发者工具，找到 Network 标签
3. 刷新页面，找到任意请求
4. 复制请求头中的 Cookie 值
5. 更新 `src/config.js` 中的 `COOKIE` 字段

## CSV文件格式

生成的CSV文件包含以下列：
- **fid**: 文件在网盘中的唯一标识符
- **文件名**: 文件的完整名称（包含扩展名）
- **创建时间**: 文件创建时间，格式为 年-月-日 时:分:秒

## 注意事项

1. **Cookie有效期**：Cookie 信息会过期，需要定期更新
2. **请求频率**：建议设置适当的请求间隔，避免被限制
3. **文件去重**：工具会自动检测重复文件并停止获取
4. **删除确认**：删除操作会要求用户确认，避免误删
5. **试运行模式**：建议先使用 `--dry-run` 模式查看将要删除的文件

## 错误处理

- 网络请求失败时会自动重试
- 删除失败的文件会记录在错误日志中
- 支持断点续传（重新运行会继续获取）

## 示例场景

### 场景1：获取所有文档文件
```bash
npm run fetch
```

### 场景2：只保留PDF和Word文档
```bash
# 先获取文件列表
npm run fetch

# 删除除PDF和Word外的所有文件
npm run delete -- -k "pdf,doc,docx"
```

### 场景3：安全删除（试运行）
```bash
# 查看将要删除的文件
npm run delete -- --dry-run

# 确认无误后执行删除
npm run delete
```

## 故障排除

1. **Cookie无效**：更新配置文件中的Cookie信息
2. **网络错误**：检查网络连接，适当增加请求间隔
3. **权限不足**：确保有删除文件的权限
4. **文件不存在**：检查CSV文件路径是否正确

## 技术支持

如遇到问题，请检查：
1. Node.js 版本（建议 16+）
2. 依赖是否正确安装
3. 配置文件是否正确
4. 网络连接是否正常
