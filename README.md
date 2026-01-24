# File2Voice (AI配音)

这是一个基于 AI 的配音工具，支持将文档（PDF/DOCX）内容提取并转换为语音 (TTS)。项目包含 Python FastAPI 后端和 React Frontend 前端。

## 功能特性

*   **文档提取**: 支持从 PDF 和 DOCX 文件中提取文本。
*   **语音合成**: 使用 Edge TTS (或其他配置的引擎) 将提取的文本转换为高质量语音。
*   **文件管理**: 生成音频文件的管理和下载。
*   **可视化界面**: 提供友好的 Web 界面进行操作。
*   **Docker 支持**: 提供一键式容器化部署。

## 技术栈

*   **后端**: Python 3.10+, FastAPI
*   **前端**: React, Vite, TypeScript
*   **容器化**: Docker, Docker Compose, Nginx
*   **其他**: FFmpeg (用于音频处理)

## 🚀 快速启动

### 方式一：Docker 部署 (推荐)

如果您已安装 Docker Desktop，這是最简单的方式。无需配置本地环境。

1.  **Windows 用户**: 双击运行根目录下的 **`start_docker.bat`** 脚本。
2.  **通用方式**: 在终端运行 `docker-compose up -d --build`。

启动后访问：
- **Web 界面**: [http://localhost](http://localhost)
- **API 文档**: [http://localhost:8000/docs](http://localhost:8000/docs)

详细说明请参考 [README_DOCKER.md](./README_DOCKER.md)。

### 方式二：本地开发启动

如果您需要进行代码开发，可以使用此方式。

**依赖要求**: Python 3.10+, Node.js, FFmpeg。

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

## GitHub 仓库

项目地址: [https://github.com/qinghao20100808-sudo/file2voice](https://github.com/qinghao20100808-sudo/file2voice)

## 贡献

欢迎提交 Issue 或 Pull Request 来改进本项目。
