@echo off
chcp 65001 > nul
set LOG=%~dp0server.log
> "%LOG%" echo [%date% %time%] 启动服务器...

REM 进入项目目录
cd /d "%~dp0\wenmai_search"
if errorlevel 1 (
    >> "%LOG%" echo [错误] 无法进入目录: %~dp0\wenmai_search
    echo [错误] 无法进入项目目录，按任意键查看日志...
    pause
    notepad "%LOG%"
    exit /b 1
)
>> "%LOG%" echo [OK] 当前目录: %cd%

REM 检查 api.py
if not exist "api.py" (
    >> "%LOG%" echo [错误] 未找到 api.py
    echo [错误] 未找到 api.py，按任意键查看日志...
    pause
    notepad "%LOG%"
    exit /b 1
)
>> "%LOG%" echo [OK] api.py 存在

REM 检查 Python
set PYTHON=%~dp0venv\Scripts\python.exe
if not exist "%PYTHON%" (
    >> "%LOG%" echo [错误] 未找到 Python: %PYTHON%
    echo [错误] 未找到 Python，按任意键查看日志...
    pause
    notepad "%LOG%"
    exit /b 1
)
>> "%LOG%" echo [OK] Python: %PYTHON%

REM 检查端口是否被占用
netstat -ano | findstr ":8000" > nul
if not errorlevel 1 (
    echo [警告] 端口 8000 已被占用，尝试关闭占用进程...
    for /f "tokens=5" %%a in ('netstat -ano ^| findstr ":8000"') do (
        taskkill /PID %%a /F > nul 2>&1
        echo [OK] 已关闭占用进程 PID=%%a
    )
)

echo.
echo ========================================
echo   [文脉搜] 正在启动服务器...
echo   访问地址: http://localhost:8000
echo   日志文件: %LOG%
echo ========================================
echo.
echo [提示] 请不要关闭此窗口，服务器正在运行...
echo.

REM 启动服务器并将输出同时显示和写入日志
"%PYTHON%" api.py >> "%LOG%" 2>&1

if errorlevel 1 (
    echo.
    echo [错误] 服务器异常退出，按任意键查看详细日志...
    pause
    notepad "%LOG%"
) else (
    echo.
    echo 服务器已停止，按任意键关闭...
    pause
)
