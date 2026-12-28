FROM maven:3-eclipse-temurin-25 AS build
WORKDIR /app
COPY pom.xml ./
COPY src ./src
RUN mvn -B -ntp -DskipTests package

FROM eclipse-temurin:25-jre-noble
WORKDIR /app
COPY --from=build /app/target/*.war /app/app.war
USER 10001:10001
EXPOSE 10000
ENTRYPOINT ["java", "-jar", "/app/app.war"]
