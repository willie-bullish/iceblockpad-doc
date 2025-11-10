#!/bin/bash

# Exit on error
set -e

# Configuration
APP_NAME="bpad-doc"
APP_DIR="/var/www/$APP_NAME"
REPO_URL="https://github.com/yourusername/$APP_NAME.git"  # Replace with your actual repository URL
BRANCH="main"  # Replace with your branch name

# Colors for output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${YELLOW}Starting deployment of $APP_NAME...${NC}"

# Check if the application directory exists
if [ ! -d "$APP_DIR" ]; then
  echo -e "${YELLOW}Creating application directory...${NC}"
  sudo mkdir -p $APP_DIR
  sudo chown $USER:$USER $APP_DIR
fi

# Navigate to the application directory
cd $APP_DIR

# Check if this is the first deployment
if [ ! -d ".git" ]; then
  echo -e "${YELLOW}First deployment, cloning repository...${NC}"
  git clone $REPO_URL .
  git checkout $BRANCH
else
  echo -e "${YELLOW}Pulling latest changes...${NC}"
  git fetch --all
  git reset --hard origin/$BRANCH
fi

# Install dependencies
echo -e "${YELLOW}Installing dependencies...${NC}"
npm ci

# Build the application
echo -e "${YELLOW}Building the application...${NC}"
npm run build

# Setup PM2 if not already set up
if ! command -v pm2 &> /dev/null; then
  echo -e "${YELLOW}Installing PM2...${NC}"
  npm install -g pm2
fi

# Check if the app is already running in PM2
if pm2 list | grep -q "$APP_NAME"; then
  echo -e "${YELLOW}Restarting the application...${NC}"
  pm2 restart $APP_NAME
else
  echo -e "${YELLOW}Starting the application with PM2...${NC}"
  pm2 start npm --name "$APP_NAME" -- start
  # Save PM2 configuration to restart on server reboot
  pm2 save
  # Setup PM2 to start on system startup
  pm2 startup
fi

# Setup Nginx if not already set up
if ! command -v nginx &> /dev/null; then
  echo -e "${YELLOW}Installing Nginx...${NC}"
  sudo apt update
  sudo apt install -y nginx
fi

# Create Nginx configuration
echo -e "${YELLOW}Setting up Nginx configuration...${NC}"
sudo tee /etc/nginx/sites-available/$APP_NAME > /dev/null << EOF
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;  # Replace with your domain

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host \$host;
        proxy_cache_bypass \$http_upgrade;
    }
}
EOF

# Enable the site if not already enabled
if [ ! -f /etc/nginx/sites-enabled/$APP_NAME ]; then
  sudo ln -s /etc/nginx/sites-available/$APP_NAME /etc/nginx/sites-enabled/
fi

# Test Nginx configuration
echo -e "${YELLOW}Testing Nginx configuration...${NC}"
sudo nginx -t

# Reload Nginx to apply changes
echo -e "${YELLOW}Reloading Nginx...${NC}"
sudo systemctl reload nginx

echo -e "${GREEN}Deployment completed successfully!${NC}"
echo -e "${GREEN}Your application is now running at http://yourdomain.com${NC}" 