const fs = require('fs');
const html = [
  '<!doctype html>',
  '<html lang="en">',
  '  <head>',
  '    //fonts.googleapis.com" />',
  '    //fonts.gstatic.com" crossorigin />',
  '    //fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;0,900;1,400&family=Inter:wght@300;400;500;600&display=swap" rel="stylesheet" />',
  '    <meta charset="UTF-8" />',
  '    /svg+xml" href="/vite.svg" />',
  '    <meta name="viewport" content="width=device-width, initial-scale=1.0" />',
  '    <title>My Assumable Home</title>',
  '  </head>',
  '  <body>',
  '    <div id="root"></div>',
  '    <script type="module" src="/src/main.jsx"></script>',
  '  </body>',
  '</html>'
].join('\n');
fs.writeFileSync('index.html', html);
console.log('index.html fixed!');
