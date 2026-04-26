@echo off
echo Starting npm install...
npm install jose clsx tailwind-merge embla-carousel-autoplay embla-carousel-fade embla-carousel-react framer-motion lucide-react --no-package-lock --no-audit --no-fund
echo npm install finished with exit code %errorlevel%
