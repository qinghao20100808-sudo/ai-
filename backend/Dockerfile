# 使用官方 Python 运行时作为父镜像
FROM python:3.9-slim

# 设置环境变量
ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1

# 设置容器在的工作目录
WORKDIR /app

# 安装系统依赖 (ffmpeg 是 pydub 必须的)
RUN apt-get update && apt-get install -y --no-install-recommends \
    ffmpeg \
    && rm -rf /var/lib/apt/lists/*

# 将 requirements 文件复制到容器中
COPY requirements.txt .

# 安装 Python 依赖
RUN pip install --no-cache-dir -r requirements.txt

# 复制其余的应用代码
COPY . .

# 暴露应用运行的端口
EXPOSE 8000

# 运行应用程序
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
