package za.k53ready.app;

import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.security.MessageDigest;

/** Plain downloads. No Android code, so it can be tested on any computer. */
final class Download {
    interface Progress { void at(int percent); }
    private static final int MAX = 60 * 1024 * 1024;

    private Download() {}

    static String text(String url) throws IOException {
        ByteArrayOutputStream out = new ByteArrayOutputStream();
        copy(url, out, 64 * 1024, null, null);
        return new String(out.toByteArray(), "UTF-8");
    }

    /** Saves url to file. Deletes the file and throws if it is not exactly what sha256 describes. */
    static void file(String url, File file, String sha256, Progress p) throws Exception {
        MessageDigest d = MessageDigest.getInstance("SHA-256");
        boolean ok = false;
        try {
            OutputStream out = new FileOutputStream(file);
            try { copy(url, out, MAX, d, p); } finally { out.close(); }
            StringBuilder hex = new StringBuilder();
            for (byte b : d.digest()) hex.append(String.format("%02x", b & 0xff));
            ok = hex.toString().equalsIgnoreCase(sha256);
            if (!ok) throw new IOException("Downloaded file does not match");
        } finally {
            if (!ok) file.delete();
        }
    }

    private static void copy(String url, OutputStream out, int max, MessageDigest d, Progress p) throws IOException {
        HttpURLConnection c = (HttpURLConnection) new URL(url).openConnection();
        c.setConnectTimeout(15000);
        c.setReadTimeout(30000);
        c.setUseCaches(false);
        try {
            if (c.getResponseCode() != 200) throw new IOException("HTTP " + c.getResponseCode());
            int size = c.getContentLength(), total = 0, shown = -1, n;
            InputStream in = c.getInputStream();
            byte[] buf = new byte[16384];
            while ((n = in.read(buf)) > 0) {
                total += n;
                if (total > max) throw new IOException("File too large");
                out.write(buf, 0, n);
                if (d != null) d.update(buf, 0, n);
                if (p != null && size > 0) {
                    int pc = (int) (100L * total / size);
                    if (pc != shown) p.at(shown = pc);
                }
            }
        } finally {
            c.disconnect();
        }
    }
}
