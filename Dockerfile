# Use Bun Debian as base image
FROM oven/bun:1.3-debian AS base

# Install Pandoc 3.x and minimal LaTeX packages for PDF support
# Based on: https://pandoc.org/installing.html
RUN apt-get update && apt-get install -y \
    # Additional tools
    curl \
    ca-certificates \
    # Minimal LaTeX for PDF generation
    texlive-latex-base \
    texlive-latex-recommended \
    && update-ca-certificates \
    && rm -rf /var/lib/apt/lists/*

# Install dependencies only when needed
FROM base AS deps
WORKDIR /app

# Copy package files
COPY package.json bun.lock* ./

# Install dependencies using bun
RUN bun install --frozen-lockfile

# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app
ENV NODE_ENV=production
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Build the Next.js application
RUN bun run build

# Production image, copy all the files and run next
FROM oven/bun:1.3-debian AS runner
WORKDIR /app

# Install Pandoc 3.x and minimal LaTeX for runtime
RUN apt-get update && apt-get install -y --no-install-recommends \
    curl \
    ca-certificates \
    texlive-latex-base \
    texlive-latex-recommended \
    && update-ca-certificates \
    && rm -rf /var/lib/apt/lists/* \
    # Install Pandoc 3.x from GitHub releases
    && PANDOC_VERSION=3.8.2 \
    && curl -L -o pandoc.deb https://github.com/jgm/pandoc/releases/download/${PANDOC_VERSION}/pandoc-${PANDOC_VERSION}-1-amd64.deb \
    && dpkg -i pandoc.deb \
    && rm pandoc.deb

ENV NODE_ENV=production

RUN useradd --system --uid 1001 nextjs

COPY --from=builder /app/public ./public

# Set the correct permission for prerender cache
RUN mkdir .next
RUN chown nextjs:bun .next

# Automatically leverage output traces to reduce image size
COPY --from=builder --chown=nextjs:bun /app/.next/standalone ./
COPY --from=builder --chown=nextjs:bun /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

# Start the server with Bun
CMD ["bun", "server.js"]
