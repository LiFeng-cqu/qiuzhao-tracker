@echo off
rem 本地启动后端（使用 local 配置，读取 application-local.yml）
cd /d %~dp0
call .\mvnw.cmd spring-boot:run -Dspring-boot.run.profiles=local
