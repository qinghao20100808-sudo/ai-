# File2Voice (AI配音)

这是一个基于 AI 的配音工具，支持将文档（PDF/DOCX）内容提取并转换为语音 (TTS)。项目包含 Python FastAPI 后端和 React Frontend 前端。

## 功能特性

*   **文档提取**: 支持从 PDF 和 DOCX 文件中提取文本。
*   **语音合成**: 使用 Edge TTS (或其他配置的引擎) 将提取的文本转换为高质量语音。
*   **文件管理**: 生成音频文件的管理和下载。
*   **可视化界面**: 提供友好的 Web 界面进行操作。

## 技术栈

*   **后端**: Python 3.10+, FastAPI
*   **前端**: React, Vite, TypeScript
*   **其他**: FFmpeg (用于音频处理)

## 环境要求

在运行项目之前，请确保您的系统已安装以下软件：

1.  **Python 3.10 或更高版本**: [下载 Python](https://www.python.org/downloads/)
2.  **Node.js (含 npm)**: [下载 Node.js](https://nodejs.org/)
3.  **FFmpeg**: [下载 FFmpeg](https://ffmpeg.org/download.html) (主要用于后端音频处理，请确保 `ffmpeg` 命令在系统 PATH 环境变量中可用)
4.  **Git**: [下载 Git](https://git-scm.com/)

## 快速开始 (Windows)

项目根目录提供了一个一键启动脚本，可以自动启动后端和前端服务。

1.  双击运行根目录下的 **`start_project.bat`** 脚本。
2.  脚本会自动为您启动后端 API 服务和前端开发服务器。
3.  默认情况下，浏览器会自动打开前端页面 (通常是 `http://localhost:5173`)。

## 手动安装与运行

如果您需要分别手动运行服务，或者在非 Windows 环境下运行，请参考以下步骤。

### 1. 后端 (Backend)

进入 `backend` 目录：

```bash
cd backend
```

**安装依赖:**

建议使用虚拟环境：

```bash
python -m venv venv
# Windows 激活虚拟环境:
venv\Scripts\activate
# Linux/Mac 激活虚拟环境:
# source venv/bin/activate

pip install -r requirements.txt
```

**启动服务:**

```bash
uvicorn main:app --host 0.0.0.0 --port 8000 --reload
```
后端服务将在 `http://localhost:8000` 启动。API 文档可在 `http://localhost:8000/docs` 查看。

### 2. 前端 (File2Voice)

进入 `file2voice` 目录：

```bash
cd file2voice
```

**安装依赖:**

```bash
npm install
```

**启动服务:**

```bash
npm run dev
```
前端服务将在 `http://localhost:5173` (或其他可用端口) 启动。

## GitHub 仓库

项目地址: [https://github.com/qinghao20100808-sudo/file2voice](https://github.com/qinghao20100808-sudo/file2voice)

## 贡献

欢迎提交 Issue 或 Pull Request 来改进本项目。
