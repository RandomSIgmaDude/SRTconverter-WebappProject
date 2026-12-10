import './html_mount/mount.js';

import { initFileHandling } from "./input/fileHandling.js";
import { initConvertHandling, setConvertEnabled } from "./input/convertHandling.js";

initConvertHandling();
initFileHandling({
    onFileChange: (file) => setConvertEnabled(Boolean(file)),
});