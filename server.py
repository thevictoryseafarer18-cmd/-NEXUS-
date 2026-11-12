import http.server
import socketserver
import os
import sys

PORT = 8080
DIRECTORY = os.path.dirname(os.path.abspath(__file__))

class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)

if __name__ == '__main__':
    # Allow port reuse
    socketserver.TCPServer.allow_reuse_address = True
    try:
        with socketserver.TCPServer(("", PORT), Handler) as httpd:
            print(f"Terminal running at: http://localhost:{PORT}")
            print(f"Press Ctrl+C to terminate.")
            httpd.serve_forever()
    except OSError as e:
        print(f"Port {PORT} in use or error: {e}. Trying fallback port 8081...")
        PORT = 8081
        with socketserver.TCPServer(("", PORT), Handler) as httpd:
            print(f"Terminal running at: http://localhost:{PORT}")
            httpd.serve_forever()
