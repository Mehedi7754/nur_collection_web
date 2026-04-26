const modules = [
  'jose',
  'framer-motion',
  'lucide-react',
  'clsx',
  'tailwind-merge',
  'embla-carousel-react',
  'embla-carousel-autoplay',
  'embla-carousel-fade',
  'mongodb',
  'mongoose',
  'bcryptjs'
];

const results = {};
for (const mod of modules) {
  try {
    require(mod);
    results[mod] = 'Found';
  } catch (e) {
    results[mod] = 'Missing: ' + e.message;
  }
}

console.log(JSON.stringify(results, null, 2));
require('fs').writeFileSync('dep_check_results.json', JSON.stringify(results, null, 2));
