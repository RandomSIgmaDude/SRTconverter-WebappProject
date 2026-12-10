import './html_mount/mount.js';

import { initFileHandling } from "./input/fileHandling.js";
import { initConvertHandling, setConvertEnabled } from "./input/convertHandling.js";
import { initDownloadHandling, clearDownload } from "./download/downloadHandling.js";

initConvertHandling();
initDownloadHandling();
initFileHandling({
    onFileChange: (file) => {
        setConvertEnabled(Boolean(file));
        clearDownload();
    },
});