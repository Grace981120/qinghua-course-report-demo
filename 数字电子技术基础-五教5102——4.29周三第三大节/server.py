"""Run the demo with: python3 server.py"""
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
import os
import argparse
import re

os.chdir(Path(__file__).parent)


class PreviewHandler(SimpleHTTPRequestHandler):
    """Always serve current files while developing the local demo."""

    def send_head(self):
        self._byte_range = None
        if "If-Modified-Since" in self.headers:
            del self.headers["If-Modified-Since"]
        requested = self.headers.get("Range", "")
        path = self.translate_path(self.path)
        if requested and os.path.isfile(path):
            match = re.fullmatch(r"bytes=(\d*)-(\d*)", requested.strip())
            size = os.path.getsize(path)
            if not match or not size:
                self.send_error(416, "Invalid byte range")
                return None
            first, last = match.groups()
            if not first and not last:
                self.send_error(416, "Invalid byte range")
                return None
            start = int(first) if first else max(0, size - int(last))
            end = min(size - 1, int(last)) if last and first else size - 1
            if start >= size or end < start:
                self.send_error(416, "Invalid byte range")
                return None
            file = open(path, "rb")
            self._byte_range = (start, end)
            self.send_response(206)
            self.send_header("Content-type", self.guess_type(path))
            self.send_header("Content-Range", f"bytes {start}-{end}/{size}")
            self.send_header("Content-Length", str(end - start + 1))
            self.end_headers()
            return file
        return super().send_head()

    def copyfile(self, source, outputfile):
        if self._byte_range is None:
            return super().copyfile(source, outputfile)
        start, end = self._byte_range
        source.seek(start)
        remaining = end - start + 1
        while remaining:
            chunk = source.read(min(1024 * 1024, remaining))
            if not chunk:
                break
            outputfile.write(chunk)
            remaining -= len(chunk)

    def end_headers(self):
        self.send_header("Accept-Ranges", "bytes")
        self.send_header("Cache-Control", "no-store")
        return super().end_headers()


parser = argparse.ArgumentParser()
parser.add_argument('--port', type=int, default=5178)
args = parser.parse_args()
server = ThreadingHTTPServer(("127.0.0.1", args.port), PreviewHandler)
print(f"教学质量台账 DEMO → http://127.0.0.1:{args.port}", flush=True)
server.serve_forever()
