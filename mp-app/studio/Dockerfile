# Muscle Paradise — ایمیج استودیو (nginx + SPA + پراکسی API)
# ساخت از ریشهٔ مخزن: docker build -f mp-app/studio/Dockerfile -t mp-studio .
FROM node:20-alpine AS build
# چرا این layout؟ `src/lib/designTokens.ts` فایل مشترک را با
# `../../../shared/design-tokens.json` می‌خواند؛ پس ایمج باید همان شکل مخزن را
# داشته باشد: /src/mp-app/studio + /src/mp-app/shared. با `WORKDIR /src` و
# کپیِ تنها پوشهٔ studio، build با TS2307 می‌شکست (دور ۲۲ در staging دیده شد).
WORKDIR /src/mp-app/studio
COPY mp-app/studio/package.json mp-app/studio/package-lock.json ./
RUN npm ci
COPY mp-app/shared/design-tokens.json /src/mp-app/shared/design-tokens.json
COPY mp-app/studio/ ./
RUN npm run build

FROM nginx:1.27-alpine
# The official entrypoint renders STUDIO_TRUSTED_PROXY into this Nginx template.
COPY mp-app/studio/nginx.conf /etc/nginx/templates/default.conf.template
COPY --from=build /src/mp-app/studio/dist /usr/share/nginx/html
EXPOSE 80
