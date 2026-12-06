# Deploy KhulaNode with Dokploy

Create a **Docker Compose** service in Dokploy using the KhulaNode website Git repository. Select the `revamp-2027` branch and the root `docker-compose.yml`.

In **Domains**, attach your hostname to service `khulanode-web` on container port `80`, with path `/`. Enable HTTPS using your preferred Dokploy certificate settings, then deploy. Dokploy routes domain traffic to the container on its Docker network. The Compose file publishes zero host ports.

The image serves the static site from `dist/`. It needs no application environment variables or bind mounts. The enquiry form needs a separate submission endpoint before it can send mail.
