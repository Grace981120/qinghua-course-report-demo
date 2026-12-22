"""Serve the demo locally, with byte ranges for video playback on Safari."""

import argparse
import os
import re
from functools import partial
from http import HTTPStatus
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit


class DemoHandler(SimpleHTTPRequestHandler):
    extensions_map = {**SimpleHTTPRequestHandler.extensions_map, '.mp4': 'video/mp4'}

    def send_head(self):
        self.video_range = None
        is_video = urlsplit(self.path).path.lower().endswith('.mp4')
        match = re.fullmatch(r'bytes=(\d*)-(\d*)', self.headers.get('Range', ''))
        if not is_video or not match or not any(match.groups()):
            return super().send_head()

        try:
            video = open(self.translate_path(self.path), 'rb')
        except OSError:
            return super().send_head()

        total = os.fstat(video.fileno()).st_size
        first, last = match.groups()
        start = int(first) if first else max(0, total - int(last))
        end = min(total - 1, int(last)) if first and last else total - 1
        if not 0 <= start <= end:
            video.close()
            self.send_response(HTTPStatus.REQUESTED_RANGE_NOT_SATISFIABLE)
            self.send_header('Content-Range', f'bytes */{total}')
            self.send_header('Content-Length', '0')
            self.end_headers()
            return None

        self.video_range = (start, end - start + 1)
        self.send_response(HTTPStatus.PARTIAL_CONTENT)
        self.send_header('Content-Type', 'video/mp4')
        self.send_header('Content-Range', f'bytes {start}-{end}/{total}')
        self.send_header('Content-Length', str(end - start + 1))
        self.end_headers()
        return video

    def end_headers(self):
        if urlsplit(self.path).path.lower().endswith('.mp4'):
            self.send_header('Accept-Ranges', 'bytes')
        super().end_headers()

    def copyfile(self, source, outputfile):
        if not self.video_range:
            return super().copyfile(source, outputfile)
        start, remaining = self.video_range
        source.seek(start)
        while remaining:
            chunk = source.read(min(remaining, 64 * 1024))
            if not chunk:
                break
            outputfile.write(chunk)
            remaining -= len(chunk)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--host', default='127.0.0.1')
    parser.add_argument('--port', default=8766, type=int)
    args = parser.parse_args()
    handler = partial(DemoHandler, directory=str(Path(__file__).resolve().parent))
    with ThreadingHTTPServer((args.host, args.port), handler) as server:
        print(f'Watermark Lab: http://{args.host}:{server.server_port}/', flush=True)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass
