const fs = require('fs');
const path = require('path');

// Because build.js is inside the 'website' folder, __dirname is already the root
const websiteDir = __dirname;
const headerPath = path.join(websiteDir, 'partials', 'header.html');
const footerPath = path.join(websiteDir, 'partials', 'footer.html');
const schemaPath = path.join(websiteDir, 'partials', 'entity-graph.html');

// Read the single-source-of-truth partials
const headerContent = fs.readFileSync(headerPath, 'utf8');
const footerContent = fs.readFileSync(footerPath, 'utf8');
const schemaContent = fs.existsSync(schemaPath) ? fs.readFileSync(schemaPath, 'utf8') : '';

// Recursively find and update all HTML files
function stitchPages(directory) {
    const files = fs.readdirSync(directory);

    for (const file of files) {
        const fullPath = path.join(directory, file);
        const stat = fs.statSync(fullPath);

        // Ignore the partials folder itself, dive into other folders
        if (stat.isDirectory() && file !== 'partials') {
            stitchPages(fullPath);
        } else if (fullPath.endsWith('.html')) {
            let content = fs.readFileSync(fullPath, 'utf8');
            let modified = false;

            if (schemaContent && content.includes('<!-- INJECT_SCHEMA -->')) {
                content = content.replace('<!-- INJECT_SCHEMA -->', schemaContent);
                modified = true;
            }
            if (content.includes('<!-- INJECT_HEADER -->')) {
                content = content.replace('<!-- INJECT_HEADER -->', headerContent);
                modified = true;
            }
            if (content.includes('<!-- INJECT_FOOTER -->')) {
                content = content.replace('<!-- INJECT_FOOTER -->', footerContent);
                modified = true;
            }

            if (modified) {
                fs.writeFileSync(fullPath, content, 'utf8');
                console.log(`Successfully stitched: ${path.relative(websiteDir, fullPath)}`);
            }
        }
    }
}

stitchPages(websiteDir);
console.log('Build complete: All pages are stitched with header, footer, and entity graph.');
