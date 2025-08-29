# 夸克网盘资源管理工具

一个基于Node.js的夸克网盘资源管理工具，支持获取网盘资源、批量删除文件等功能。

## 🚀 功能特性

### 获取网盘资源
- ✅ 分页获取，每次获取50条
- ✅ 自动检测重复文件，避免重复获取
- ✅ 时间格式化：年-月-日 时:分:秒
- ✅ 支持CSV导出，包含fid、文件名、创建时间
- ✅ 可配置请求间隔和最大页数

### 批量删除文件
- ✅ 支持指定格式保留（如：pdf,doc,docx）
- ✅ 批量删除，可配置批次大小
- ✅ 试运行模式，安全预览删除操作
- ✅ 删除确认机制，防止误删
- ✅ 详细的删除结果统计

## 📦 安装

```bash
# 克隆项目
git clone <repository-url>
cd wangpan

# 安装依赖
npm install
```

## ⚙️ 配置

在使用前，需要更新 `src/config.js` 文件中的Cookie信息：

1. 登录夸克网盘网页版
2. 打开浏览器开发者工具 → Network标签
3. 刷新页面，找到任意请求
4. 复制请求头中的Cookie值
5. 更新 `src/config.js` 中的 `COOKIE` 字段

## 🎯 使用方法

### 基本命令

```bash
# 显示帮助
node index.js help

# 获取网盘资源
node index.js fetch

# 批量删除文件
node index.js delete -k "pdf,doc,docx" --dry-run
```

### 获取网盘资源

```bash
# 基本用法
node index.js fetch

# 指定输出文件
node index.js fetch -o ./my_files.csv

# 设置请求间隔和最大页数
node index.js fetch -d 2000 -m 50
```

**参数说明：**
- `-o, --output <file>`: 输出CSV文件路径（默认：./quark_files.csv）
- `-d, --delay <ms>`: 请求间隔延迟，单位毫秒（默认：1000ms）
- `-m, --max-pages <number>`: 最大获取页数（默认：100）

### 批量删除文件

```bash
# 删除所有文件
node index.js delete

# 保留指定格式的文件
node index.js delete -k "pdf,doc,docx"

# 试运行模式（不实际删除）
node index.js delete --dry-run

# 自定义批量大小和延迟
node index.js delete --batch-size 5 -d 3000

# 指定CSV文件和保留格式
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

## 📁 项目结构

```
wangpan/
├── src/
│   ├── config.js          # 配置文件
│   ├── utils.js           # 工具函数
│   ├── fetchFiles.js      # 获取文件功能
│   └── deleteFiles.js     # 删除文件功能
├── index.js               # 主入口文件
├── package.json           # 项目配置
├── README.md              # 项目说明
├── USAGE.md               # 详细使用说明
└── quark.sh               # 接口参考
```

## 🔧 技术栈

- **Node.js** - 运行环境
- **Axios** - HTTP请求库
- **csv-writer** - CSV文件写入
- **csv-parse** - CSV文件解析
- **Commander** - 命令行参数解析

## ⚠️ 注意事项

1. **Cookie有效期**：Cookie信息会过期，需要定期更新
2. **请求频率**：建议设置适当的请求间隔，避免被限制
3. **文件去重**：工具会自动检测重复文件并停止获取
4. **删除确认**：删除操作会要求用户确认，避免误删
5. **试运行模式**：建议先使用 `--dry-run` 模式查看将要删除的文件

## 📋 CSV文件格式

生成的CSV文件包含以下列：
- **fid**: 文件在网盘中的唯一标识符
- **文件名**: 文件的完整名称（包含扩展名）
- **创建时间**: 文件创建时间，格式为 年-月-日 时:分:秒

## 🚨 错误处理

- 网络请求失败时会自动重试
- 删除失败的文件会记录在错误日志中
- 支持断点续传（重新运行会继续获取）

## 📖 更多信息

详细的使用说明请参考 [USAGE.md](./USAGE.md) 文件。

## 📄 许可证

ISC License