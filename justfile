# frontend tasks (requires just + pnpm 9)

# Установить зависимости
install:
    pnpm install

# Dev-сервер Vite (http://localhost:5173)
dev:
    pnpm dev

# Веб-сборка в dist/
build:
    pnpm build

# Проверить, что в src/ нет сетевых вызовов (fetch/axios/WebSocket/grpc-клиенты)
no-network:
    ! grep -RInE 'fetch\(|axios|WebSocket\(|from[[:space:]]+["'\'']grpc|require\([[:space:]]*["'\'']grpc' src/ || (echo "network calls are forbidden in frontend" && exit 1)

# Tauri desktop dev
tauri-dev:
    pnpm tauri:dev

# Android APK (нужны Android SDK/NDK, Rust, JDK 17)
apk:
    pnpm tauri android init
    pnpm tauri:build:apk

# Desktop-бандл (опционально, локально)
desktop:
    pnpm tauri:build:desktop
