module.exports = {
  apps: [
    { name: 'api', script: 'server/index.js', cwd: __dirname },
    { name: 'web', script: 'node_modules/vite/bin/vite.js', args: 'preview --port 5173 --host', cwd: __dirname },
  ],
};
