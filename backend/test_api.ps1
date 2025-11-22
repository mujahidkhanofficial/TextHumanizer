$loginUrl = "http://localhost:5000/api/auth/login"
$humanizeUrl = "http://localhost:5000/api/humanize"

$loginBody = @{
    email = "test@example.com"
    password = "password123"
} | ConvertTo-Json

try {
    Write-Host "Logging in..."
    $loginResponse = Invoke-RestMethod -Uri $loginUrl -Method Post -Body $loginBody -ContentType "application/json"
    $token = $loginResponse.token
    Write-Host "Login successful. Token received."

    $humanizeBody = @{
        text = "Artificial intelligence is changing the world."
        mode = "professional"
        settings = @{
            preserveTechnicalTerms = $true
            humannessLevel = 5
        }
    } | ConvertTo-Json

    Write-Host "Calling Humanize API..."
    $headers = @{
        Authorization = "Bearer $token"
    }
    $humanizeResponse = Invoke-RestMethod -Uri $humanizeUrl -Method Post -Body $humanizeBody -ContentType "application/json" -Headers $headers
    
    Write-Host "Humanize Response:"
    $humanizeResponse | ConvertTo-Json -Depth 5
} catch {
    Write-Host "Error:"
    Write-Host $_.Exception.Message
    if ($_.Exception.Response) {
        $reader = New-Object System.IO.StreamReader($_.Exception.Response.GetResponseStream())
        $responseBody = $reader.ReadToEnd()
        Write-Host "Response Body: $responseBody"
    }
}
