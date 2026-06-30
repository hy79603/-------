# 康龄汇官网 - 本地开发服务器启动脚本
# 用法: 右键 "使用 PowerShell 运行"

$root = "G:\project\康龄汇官网项目"
$port = 3000

# 方法 1: 用 Node.js
try {
    $node = (Get-Command node -ErrorAction Stop).Source
    
    $code = @"
const http = require('http');
const fs = require('fs');
const path = require('path');
const PORT = $port;
const ROOT = '$root';
const MIME = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'application/javascript; charset=utf-8'};
http.createServer((req,res)=>{
  try {
    let fp = req.url==='/'?'/index.html':req.url;
    const full = path.join(ROOT,fp);
    if(!fs.existsSync(full)){
      res.writeHead(404,{'Content-Type':'text/html; charset=utf-8'});
      return res.end('<h1>404</h1>');
    }
    const d = fs.readFileSync(full);
    const ext = path.extname(fp).toLowerCase();
    res.writeHead(200,{'Content-Type':MIME[ext]||'application/octet-stream'});
    res.end(d);
  } catch(e) {
    res.writeHead(500,{'Content-Type':'text/html; charset=utf-8'});
    res.end('<h1>500</h1>');
  }
}).listen(PORT,()=>console.log('康龄汇大舞台网站已启动 >> http://localhost:'+PORT));
"@
    
    Write-Host "正在启动 Node.js 服务器..." -ForegroundColor Green
    & $node -e $code
    
} catch {
    # 方法 2: 用 .NET HttpListener
    Write-Host "Node.js 不可用，改用 PowerShell HttpListener..." -ForegroundColor Yellow
    $listener = New-Object System.Net.HttpListener
    $listener.Prefixes.Add("http://localhost:$port/")
    $listener.Start()
    Write-Host "康龄汇大舞台网站已启动 >> http://localhost:$port" -ForegroundColor Green
    Write-Host "按 Ctrl+C 停止服务" -ForegroundColor Gray
    
    try {
        while ($true) {
            $ctx = $listener.GetContext()
            $req = $ctx.Request
            $res = $ctx.Response
            $fp = $req.Url.LocalPath.TrimStart('/')
            if ([string]::IsNullOrEmpty($fp)) { $fp = "index.html" }
            $full = [System.IO.Path]::Combine($root, $fp)
            if (Test-Path $full) {
                $bytes = [System.IO.File]::ReadAllBytes($full)
                $res.ContentType = "text/html; charset=utf-8"
                if ($fp.EndsWith('.css')) { $res.ContentType = "text/css; charset=utf-8" }
                if ($fp.EndsWith('.js')) { $res.ContentType = "application/javascript; charset=utf-8" }
                $res.ContentLength64 = $bytes.Length
                $res.OutputStream.Write($bytes, 0, $bytes.Length)
            } else {
                $err = [System.Text.Encoding]::UTF8.GetBytes("<h1>404</h1>")
                $res.StatusCode = 404
                $res.ContentType = "text/html; charset=utf-8"
                $res.ContentLength64 = $err.Length
                $res.OutputStream.Write($err, 0, $err.Length)
            }
            $res.Close()
        }
    } finally {
        $listener.Stop()
    }
}
