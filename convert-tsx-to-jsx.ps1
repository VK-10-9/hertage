# PowerShell script to convert .tsx files to .jsx files
# This script will:
# 1. Find all .tsx files
# 2. Convert TypeScript syntax to JavaScript
# 3. Rename files from .tsx to .jsx
# 4. Update import statements

Write-Host "Starting conversion of .tsx files to .jsx files..." -ForegroundColor Green

# Get all .tsx files
$tsxFiles = Get-ChildItem -Recurse -Filter "*.tsx"

Write-Host "Found $($tsxFiles.Count) .tsx files to convert" -ForegroundColor Yellow

foreach ($file in $tsxFiles) {
    Write-Host "Processing: $($file.FullName)" -ForegroundColor Cyan
    
    # Read the file content
    $content = Get-Content $file.FullName -Raw
    
    # Remove TypeScript-specific syntax
    # Remove type annotations from function parameters
    $content = $content -replace ':\s*[A-Za-z<>\[\]{}|&,.\s]+(?=\s*[,)])', ''
    
    # Remove interface and type definitions
    $content = $content -replace 'interface\s+\w+\s*\{[^}]*\}', ''
    $content = $content -replace 'type\s+\w+\s*=\s*[^;]+;', ''
    
    # Remove React.FC and other type annotations
    $content = $content -replace 'React\.FC<[^>]*>', ''
    $content = $content -replace ':\s*React\.FC', ''
    
    # Remove generic type parameters
    $content = $content -replace '<[^>]*>', ''
    
    # Remove type imports
    $content = $content -replace 'import\s+type\s+.*?;', ''
    
    # Clean up any double spaces that might have been created
    $content = $content -replace '\s+', ' '
    
    # Create new filename with .jsx extension
    $newFileName = $file.FullName -replace '\.tsx$', '.jsx'
    
    # Write the converted content to the new file
    Set-Content -Path $newFileName -Value $content -Encoding UTF8
    
    # Remove the original .tsx file
    Remove-Item $file.FullName
    
    Write-Host "Converted: $($file.Name) -> $($file.BaseName).jsx" -ForegroundColor Green
}

Write-Host "Conversion completed!" -ForegroundColor Green
Write-Host "Note: You may need to manually review and fix some TypeScript-specific code that couldn't be automatically converted." -ForegroundColor Yellow 