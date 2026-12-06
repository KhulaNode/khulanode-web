# Deploy KhulaNode with Dokploy

Create a **Docker Compose** service in Dokploy using the KhulaNode website Git repository. Select the `revamp-2027` branch and the root `docker-compose.yml`.

In **Domains**, attach your hostname to service `khulanode-web` on container port `80`, with path `/`. Enable HTTPS using your preferred Dokploy certificate settings, then deploy. Dokploy routes domain traffic to the container on its Docker network. The Compose file publishes zero host ports.

Nginx serves the site from `dist/` and forwards `/api/contact` to the private `contact-api` service. Neither service needs a bind mount. Attach your domain to `khulanode-web`.

## Contact form email

In the Compose service’s **Environment** settings, set `SMTP_PASSWORD` to the SMTP password for the `admin@khulanode.com` mailbox, then redeploy. Keep that value in Dokploy’s environment settings. The SMTP settings below are already the Compose defaults.

```dotenv
EMAIL_ADAPTER=smtp
EMAIL_FROM_NAME="KhulaNode"
EMAIL_FROM_ADDRESS=admin@khulanode.com
SMTP_HOST=smtp.foundermail.mx
SMTP_PORT=587
SMTP_USERNAME=admin@khulanode.com
SMTP_PASSWORD=
```

The API requires TLS for SMTP. On port 587 it upgrades the connection with STARTTLS. Valid enquiries go to `EMAIL_FROM_ADDRESS`, with the visitor’s address set as Reply-To. Test delivery by submitting a sample enquiry after adding the password.
