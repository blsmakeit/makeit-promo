module.exports = {
  apps: [
    {
      name: 'makeit-promo',
      script: 'server.js',
      instances: 1,            // MUST stay 1 — file-based questions.json breaks with multiple instances
      autorestart: true,
      watch: false,            // never watch in production
      max_memory_restart: '200M',
      env: {
        NODE_ENV: 'production',
        PORT: 3000,
      },
      error_file: './logs/err.log',
      out_file:   './logs/out.log',
      log_date_format: 'YYYY-MM-DD HH:mm:ss',
    },
  ],
};
