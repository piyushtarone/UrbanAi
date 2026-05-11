module.exports = {
  apps: [
    {
      name: 'urbanai-api',
      script: 'dist/index.js',
      cwd: 'server',
      env: {
        NODE_ENV: 'production',
        PORT: 5000,
      },
      instances: 1,
      exec_mode: 'fork',
    },
  ],
};
