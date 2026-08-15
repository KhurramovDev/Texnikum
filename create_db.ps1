$env:PGPASSWORD='husan_00$'
$psql = 'C:\Program Files\PostgreSQL\16\bin\psql.exe'

Write-Host "1. Checking if texnikum database exists..."
$dbExists = & $psql -U postgres -h localhost -tAc "SELECT 1 FROM pg_database WHERE datname='texnikum'"

if ($dbExists -ne '1') {
    Write-Host "2. Creating database texnikum..."
    & $psql -U postgres -h localhost -c "CREATE DATABASE texnikum;"
} else {
    Write-Host "2. Database texnikum already exists."
}

Write-Host "3. Running backend/schema.sql..."
& $psql -U postgres -h localhost -d texnikum -f "backend/schema.sql"

Write-Host "4. Running seed_data.sql..."
& $psql -U postgres -h localhost -d texnikum -f "seed_data.sql"

Write-Host "SUCCESS: Database created and populated successfully!"
