module.exports = {
  apps: [{
    name: 'architect-portfolio',
    script: 'npm run dev',
    args: '-- --port 5000',
    cwd: '/home/ubuntu/works/archi/architect-portfolio',
    instances: 1,
    exec_mode: 'fork',
    watch: false,
    max_memory_restart: '1G',
    env: {
      NODE_ENV: 'development',
      PORT: '5000'
    },
    error_file: './logs/err.log',
    out_file: './logs/out.log',
    log_file: './logs/combined.log',
    time: true,
    autorestart: true,
    max_restarts: 10,
    min_uptime: '10s'
  }]
};