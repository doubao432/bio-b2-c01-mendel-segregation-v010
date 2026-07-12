from __future__ import annotations

import argparse
import functools
import http.server
import os
import webbrowser
from pathlib import Path


PROJECT_ROOT = Path(__file__).resolve().parents[1]
DIST = PROJECT_ROOT / "dist"
RUNTIME = PROJECT_ROOT / ".runtime"
PID_FILE = RUNTIME / "server.pid"
PORT = 5202
URL = "http://127.0.0.1:5202/"


def process_matches_project(pid: int) -> bool:
    try:
        import psutil
    except ImportError:
        return False
    try:
        command_line = " ".join(psutil.Process(pid).cmdline())
    except (psutil.Error, OSError):
        return False
    expected_script = str(Path(__file__).resolve())
    return expected_script.casefold() in command_line.casefold()


def main() -> None:
    parser = argparse.ArgumentParser(description="Serve the prebuilt local teaching app")
    parser.add_argument(
        "--no-open",
        action="store_true",
        help="Do not open the system browser; use this for Codex in-app-browser QA.",
    )
    args = parser.parse_args()
    index = DIST / "index.html"
    if not index.exists():
        raise SystemExit(f"缺少可运行构建：{index}")
    RUNTIME.mkdir(parents=True, exist_ok=True)
    if PID_FILE.exists():
        try:
            old_pid = int(PID_FILE.read_text(encoding="utf-8").strip())
        except ValueError:
            old_pid = -1
        if old_pid > 0 and process_matches_project(old_pid):
            print(f"程序已经运行：{URL}")
            if not args.no_open:
                webbrowser.open(URL)
            return
        PID_FILE.unlink(missing_ok=True)

    handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(DIST))
    try:
        server = http.server.ThreadingHTTPServer(("127.0.0.1", PORT), handler)
    except OSError as exc:
        raise SystemExit(f"合同端口 {PORT} 被占用，未自动换端口：{exc}") from exc

    PID_FILE.write_text(str(os.getpid()), encoding="utf-8")
    print(f"程序已启动：{URL}")
    print("服务器窗口保持可见；关闭窗口或双击“停止程序.cmd”即可停止。")
    if not args.no_open:
        webbrowser.open(URL)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()
        PID_FILE.unlink(missing_ok=True)


if __name__ == "__main__":
    main()
