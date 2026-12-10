// Injects the HTML partials into index.html.
// Vite's "?raw" suffix imports a file's contents as a plain string at build time.
import formHtml from '../../partials/form.html?raw';
import processHtml from '../../partials/process.html?raw';

document.getElementById('form-root').innerHTML = formHtml;
document.getElementById('process-root').innerHTML = processHtml;