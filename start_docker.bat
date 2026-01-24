@echo off
setlocal
chcp 65001 > nul

echo ===================================================
echo       AI 配音项目 Docker 一键启动脚本
echo ===================================================

echo [1/3] 检查 Docker 环境...
docker --version > nul 2>&1
if %errorlevel% neq 0 (
    echo [错误] 未检测到 Docker。
    echo 请确保您已安装 Docker Desktop 并将其添加到系统 PATH。
    echo 下载地址: https://www.docker.com/products/docker-desktop/
    pause
    exit /b 1
)

echo Docker 已安装。正在检查服务状态...
docker info > nul 2>&1
if %errorlevel% neq 0 (
    echo [错误] Docker 服务未运行。
    echo 请启动 Docker Desktop 后重试。
    pause
    exit /b 1
)

echo [2/3] 正在构建并启动服务 (首次运行可能需要几分钟)...
docker-compose up -d --build

if %errorlevel% neq 0 (
    echo [错误] 启动失败。请检查上方错误信息。
    pause
    exit /b 1
)

echo.
echo [3/3] 服务启动成功！
echo ===================================================
echo 前端访问地址: http://localhost
echo 后端访问地址: http://localhost:8000/docs
echo ===================================================
echo.
echo 按任意键退出...
pause > nul
