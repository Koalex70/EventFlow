FROM node:20-alpine

WORKDIR /app

EXPOSE 3000

CMD ["sh", "-lc", "if [ -f package.json ]; then if [ ! -x node_modules/.bin/next ]; then echo 'Installing frontend dependencies...'; npm install --no-audit --no-fund; fi; npm run dev -- --hostname 0.0.0.0 --port 3000; else echo 'Next.js app not found in /app (missing package.json). Sleeping...'; sleep infinity; fi"]
