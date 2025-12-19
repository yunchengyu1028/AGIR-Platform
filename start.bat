@echo off
:: 1. 防止中文乱码
chcp 65001 >nul

:: 2. 检查是否需要安装依赖 (如果 node_modules 不存在才安装)
if not exist node_modules (
    echo 正在首次安装依赖，请稍候...
    call npm install
) else (
    echo 依赖已存在，跳过安装...
)

:: 3. 启动开发服务器 (使用 call 防止脚本中断)
echo 正在启动开发服务器...
call npm run dev

:: 4. 只有当服务器崩溃或停止时才会暂停，方便看报错信息
pause