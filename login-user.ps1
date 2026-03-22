$body = @{
    email = "test@ecommerce.com"
    password = "test123"
} | ConvertTo-Json

$response = Invoke-RestMethod -Uri "http://localhost:5000/api/users/login" -Method POST -ContentType "application/json" -Body $body
$response | ConvertTo-Json
 