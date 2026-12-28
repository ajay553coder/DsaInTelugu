# Deploy DsaInTelugu on Render

## Before deploying

1. Rotate the database password previously stored in application.properties. Update local-secrets.properties with the new password.
2. Confirm local-secrets.properties and any .env files are excluded from Git. Never upload them.
3. Make sure your TiDB cluster accepts connections from Render and the JDBC URL uses TLS.

## Deploy

1. Push the project to a GitHub repository. Review the files being committed first.
2. In Render, choose **New > Blueprint** and connect the repository containing render.yaml.
3. Supply the three values requested by Render.
   - SPRING_DATASOURCE_URL: the full jdbc:mysql:// URL for your TiDB database, including TLS options.
   - SPRING_DATASOURCE_USERNAME: your database username.
   - SPRING_DATASOURCE_PASSWORD: your new database password.
4. Create the Blueprint and wait for the Docker build and health check.
5. Open https://YOUR-SERVICE.onrender.com/DsaInTelugu/index using the URL Render provides.

You can also create a Web Service manually with the Docker runtime and enter the same environment variables in its Environment settings.

## Local development

Run Spring Boot from the project root in STS. The optional local-secrets.properties file supplies the local database settings. Spring environment variables can override them. The default local address is http://localhost:5000/DsaInTelugu/index.

## Build

The Dockerfile builds an executable WAR with Java 25 and runs it with embedded Tomcat. The Docker build skips tests. Run your tests separately with Maven before deploying.
