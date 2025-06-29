# Advanced cleanup script for .jsx files after TypeScript conversion
Write-Host "Starting advanced cleanup of .jsx files..." -ForegroundColor Green

$jsxFiles = Get-ChildItem -Recurse -Filter "*.jsx"

foreach ($file in $jsxFiles) {
    Write-Host "Processing: $($file.Name)" -ForegroundColor Cyan
    
    $content = Get-Content $file.FullName -Raw
    
    # Fix import statements - replace "import * from" with "import * as"
    $content = $content -replace 'import \* from "([^"]+)"', 'import * as React from "$1"'
    $content = $content -replace 'import \* from ''([^'']+)''', 'import * as React from "$1"'
    
    # Remove TypeScript-specific syntax
    $content = $content -replace ':\s*[A-Za-z0-9_<>\[\]\|&,.\s]+(?=[,)])', ''
    $content = $content -replace 'interface\s+\w+\s*\{[^}]*\}', ''
    $content = $content -replace 'type\s+\w+\s*=\s*[^;]+;', ''
    $content = $content -replace 'import\s+type\s+.*?;', ''
    $content = $content -replace '\s+as\s+[A-Za-z0-9_<>\[\]\|&,.]+', ''
    
    # Fix React.forwardRef syntax
    $content = $content -replace 'React\.forwardRef,?\s*[^>]*>', 'React.forwardRef'
    $content = $content -replace 'React\.forwardRef\s*&\s*[^>]*>', 'React.forwardRef'
    
    # Remove generic type parameters
    $content = $content -replace '<[A-Za-z0-9_,\s]+>', ''
    
    # Fix component props syntax
    $content = $content -replace 'React\.ComponentPropsWithoutRef', 'React.ComponentProps'
    $content = $content -replace 'React\.ComponentPropsWithRef', 'React.ComponentProps'
    
    # Remove VariantProps and other type imports
    $content = $content -replace 'VariantProps', ''
    $content = $content -replace 'type\s+[A-Za-z]+\s*=\s*[^;]+;', ''
    
    # Fix function parameter destructuring
    $content = $content -replace '\(\s*\{\s*([^}]+)\s*\}\s*:\s*[^)]+\)', '({ $1 })'
    
    # Clean up extra spaces and formatting
    $content = $content -replace '\s+', ' '
    $content = $content -replace ';\s*;', ';'
    
    # Write the cleaned content back
    Set-Content -Path $file.FullName -Value $content -Encoding UTF8
    
    Write-Host "Cleaned: $($file.Name)" -ForegroundColor Green
}

Write-Host "Advanced cleanup completed!" -ForegroundColor Green 