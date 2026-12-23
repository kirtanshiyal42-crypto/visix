@echo off
cd /d "%~dp0"
if not exist apps\api\.env (
  echo JWT_SECRET="%RANDOM%%RANDOM%%RANDOM%%RANDOM%%RANDOM%%RANDOM%">apps\api\.env
)
call npm install || goto fail
call npm run db:generate || goto fail
pushd apps\api
call npx prisma db push || goto failpop
call node prisma/seed.js || goto failpop
popd
call npm run dev
goto end
:failpop
popd
:fail
echo Error aavi. Aa window no screenshot mokalo.
:end
pause
