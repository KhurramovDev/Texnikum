# ══════════════════════════════════════════════════════════════════════
#  STAGE 1 — Build (Maven + JDK 17)
# ══════════════════════════════════════════════════════════════════════
FROM maven:3.9.6-eclipse-temurin-17 AS builder

WORKDIR /build

# Dependency caching: copy pom.xml first, download deps, then copy source
COPY pom.xml .
RUN mvn dependency:go-offline -B

COPY src ./src
RUN mvn package -DskipTests -B

# ══════════════════════════════════════════════════════════════════════
#  STAGE 2 — Runtime (minimal JRE 17 Alpine ~85 MB)
# ══════════════════════════════════════════════════════════════════════
FROM eclipse-temurin:17-jre-alpine

WORKDIR /app

# Non-root user for security
RUN addgroup -S appgroup && adduser -S appuser -G appgroup

# Copy built jar
COPY --from=builder /build/target/*.jar app.jar

# Uploads directory (mapped to a Docker volume)
RUN mkdir -p /app/uploads && chown -R appuser:appgroup /app

USER appuser

EXPOSE 8080

ENTRYPOINT ["java", \
  "-XX:+UseContainerSupport", \
  "-XX:MaxRAMPercentage=75.0", \
  "-jar", "app.jar"]
