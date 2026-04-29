$env:PATH = "D:\;D:\node_modules\.bin;" + $env:PATH
$env:NODE_EXE = "D:\node.exe"

Write-Host "Starting development server..."
Write-Host "Node path: $env:NODE_EXE"

D:\node.exe (Get-ChildItem -Path "C:\Users\勋崽崽\AppData\Local\pnpm" -Filter "vite.js" -Recurse -ErrorAction SilentlyContinue | Select-Object -First 1 -ExpandProperty FullName)
