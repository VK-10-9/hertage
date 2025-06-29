# PowerShell script to update import statements to reference .jsx files
# This script will find all .jsx files and update import statements within them

Write-Host "Starting import statement updates..." -ForegroundColor Green

# Get all .jsx files
$jsxFiles = Get-ChildItem -Recurse -Filter "*.jsx"

Write-Host "Found $($jsxFiles.Count) .jsx files to update" -ForegroundColor Yellow

foreach ($file in $jsxFiles) {
    Write-Host "Processing imports in: $($file.Name)" -ForegroundColor Cyan
    
    # Read the file content
    $content = Get-Content $file.FullName -Raw
    
    # Update import statements to reference .jsx files
    # Replace .tsx with .jsx in import statements
    $content = $content -replace '\.tsx', '.jsx'
    
    # Write the updated content back to the file
    Set-Content -Path $file.FullName -Value $content -Encoding UTF8
    
    Write-Host "Updated imports in: $($file.Name)" -ForegroundColor Green
}

Write-Host "Import statement updates completed!" -ForegroundColor Green 