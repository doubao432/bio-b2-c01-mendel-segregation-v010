from __future__ import annotations

import os
import signal
import subprocess
from pathlib import Path


PROJECT_ROOT = Path(__file__).resolve().parents[1]
PID_FILE = PROJECT_ROOT / ".runtime" / "server.pid"


def process_matches_project(pid: int) -> bool:
    try:
        import psutil
    except ImportError:
        return False
    try:
        command_line = " ".join(psutil.Process(pid).cmdline())
    except (psutil.Error, OSError):
        return False
    expected_script = str((PROJECT_ROOT / "tools" / "serve_local.py").resolve())
    return expected_script.casefold() in command_line.casefold()


def main() -> None:
    if not PID_FILE.exists():
        print("当前没有记录到运行中的本地服务器。")
        return
    try:
        server_pid = int(PID_FILE.read_text(encoding="utf-8").strip())
    except ValueError:
        PID_FILE.unlink(missing_ok=True)
        print("PID 记录无效，已清理。")
        return
    if not process_matches_project(server_pid):
        print("拒绝停止：PID 的命令行无法确认属于本项目 serve_local.py。请关闭可见的服务器窗口。")
        return
    if os.name == "nt":
        subprocess.run(["taskkill", "/PID", str(server_pid), "/T", "/F"], check=False)
    else:
        try:
            os.kill(server_pid, signal.SIGTERM)
        except ProcessLookupError:
            pass
    PID_FILE.unlink(missing_ok=True)
    print("程序服务器已停止。")


if __name__ == "__main__":
    main()
