# Deploying bpad-doc to a VPS

This guide will help you deploy the bpad-doc Next.js application to your VPS.

## Prerequisites

- A VPS running Ubuntu/Debian (or similar Linux distribution)
- SSH access to your VPS
- A domain name pointing to your VPS (optional but recommended)
- Git installed on your VPS
- Node.js (v16+) and npm installed on your VPS

## Deployment Steps

### 1. Prepare Your VPS

If Node.js is not installed, install it:

```bash
# Install Node.js and npm
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Verify installation
node -v
npm -v
```

### 2. Clone the Repository

```bash
# Create the application directory
sudo mkdir -p /var/www/bpad-doc
sudo chown $USER:$USER /var/www/bpad-doc

# Clone the repository
git clone https://github.com/yourusername/bpad-doc.git /var/www/bpad-doc
cd /var/www/bpad-doc
```

### 3. Install Dependencies and Build

```bash
# Install dependencies
npm ci

# Build the application
npm run build
```

### 4. Set Up Process Manager (PM2)

PM2 will keep your application running and restart it if it crashes:

```bash
# Install PM2 globally
sudo npm install -g pm2

# Start the application with PM2
pm2 start npm --name "bpad-doc" -- start

# Set PM2 to start on system boot
pm2 save
pm2 startup
```

### 5. Set Up Nginx as a Reverse Proxy

Install Nginx if not already installed:

```bash
sudo apt update
sudo apt install -y nginx
```

Create an Nginx configuration file:

```bash
sudo nano /etc/nginx/sites-available/bpad-doc
```

Add the following configuration (replace yourdomain.com with your actual domain):

```nginx
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Enable the site and restart Nginx:

```bash
sudo ln -s /etc/nginx/sites-available/bpad-doc /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

### 6. Set Up SSL with Let's Encrypt (Optional but Recommended)

```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
```

### 7. Using the Deployment Script

Alternatively, you can use the provided `deploy.sh` script to automate the deployment process:

1. Upload the `deploy.sh` script to your VPS
2. Make it executable: `chmod +x deploy.sh`
3. Edit the script to update the repository URL and domain name
4. Run the script: `./deploy.sh`

### 8. Using Systemd Service (Alternative to PM2)

If you prefer using systemd instead of PM2:

1. Upload the `bpad-doc.service` file to your VPS
2. Move it to the systemd directory: `sudo mv bpad-doc.service /etc/systemd/system/`
3. Edit the file to update the username: `sudo nano /etc/systemd/system/bpad-doc.service`
4. Enable and start the service:
   ```bash
   sudo systemctl enable bpad-doc
   sudo systemctl start bpad-doc
   ```

## Updating the Application

To update the application:

```bash
cd /var/www/bpad-doc
git pull
npm ci
npm run build
pm2 restart bpad-doc
```

Or simply run the `deploy.sh` script again if you're using it.

## Troubleshooting

- Check the application logs: `pm2 logs bpad-doc`
- Check Nginx logs: `sudo tail -f /var/nginx/error.log`
- Check systemd logs (if using systemd): `sudo journalctl -u bpad-doc` 