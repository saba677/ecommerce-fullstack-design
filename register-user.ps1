$body = @{
    name = "Test User"
    email = "test@ecommerce.com"
    password = "test123"
} | ConvertTo-Json

$response = Invoke-RestMethod -Uri "http://localhost:3000/api/users/register" -Method POST -ContentType "application/json" -Body $body
$response | ConvertTo-Json
