# AI 配音项目 Docker 部署指南

本指南将帮助您使用 Docker 容器化部署本项目，无需在本地手动配置 Python 和 Node.js 环境。

## 前置要求

1.  **安装 Docker Desktop** (Windows)
    - 请前往 [Docker 官网](https://www.docker.com/products/docker-desktop/) 下载并安装 Docker Desktop。
    - 安装完成后，启动 Docker Desktop 确保其在后台运行。

## 快速开始

1.  双击运行项目根目录下的 **`start_docker.bat`** 脚本。
2.  脚本会自动检测环境、构建镜像并启动服务。
3.  启动成功后，访问浏览器：
    - **用户界面**: [http://localhost](http://localhost)
    - **API文档**: [http://localhost:8000/docs](http://localhost:8000/docs)

## 常用命令 (手动)

如果您熟悉命令行，也可以使用以下命令：

- **启动服务**:
  ```powershell
  docker-compose up -d --build
  ```

- **停止服务**:
  ```powershell
  docker-compose down
  ```

- **查看日志**:
  ```powershell
  docker-compose logs -f
  ```

## 故障排除

1.  **提示 "未检测到 Docker"**:
    - 请确认已安装 Docker Desktop。
    - 重新启动 PowerShell 或 CMD 以刷新环境变量。

2.  **提示 "Docker 服务未运行"**:
    - 请打开 Docker Desktop 应用程序，等待左下角显示绿色状态。

3.  **构建速度慢**:
    - 首次构建需要下载 Python 和 Node.js 镜像，取决于网络速度。后续启动会非常快。

4.  **端口冲突**:
    - 如果端口 80 或 8000 被占用，请修改 `docker-compose.yml` 中的 `ports` 映射，例如 `"8080:80"`。
