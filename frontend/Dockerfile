FROM node:20-alpine

WORKDIR /app

# Hackathon Version Info
LABEL version="hackathon-v29"
LABEL team="Agentic Architects"
LABEL event="Cardano Hackathon Asia 2025 - IBW Edition"
LABEL track="Track 2: AI Agents on Cardano"

# Install dependencies
COPY package.json ./
RUN npm install --legacy-peer-deps

# Copy source
COPY . .

# Environment variables
ENV NEXT_PUBLIC_PROJECT_ID=chennai-geniai
ENV NEXT_PUBLIC_REGION=asia-south1
ENV NEXT_PUBLIC_NETWORK=preview
ENV NEXT_PUBLIC_BLOCKFROST_KEY=previewXlD9QbEVxbzTHiAblJGz0q9Oz5m1bMlX
ENV NEXT_PUBLIC_VERSION=hackathon-v29-nov-2025
ENV NEXT_PUBLIC_TEAM=Agentic-Architects
ENV NEXT_TELEMETRY_DISABLED=1
ENV NODE_ENV=production

# Build
RUN npm run build

# Expose port
EXPOSE 8080
ENV PORT=8080

# Start
CMD ["npm", "start"]
