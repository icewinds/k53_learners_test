package za.k53ready.app;

import android.app.Activity;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageInstaller;
import android.net.Uri;
import android.os.Build;
import android.provider.Settings;
import android.util.Log;
import java.io.File;
import java.io.FileInputStream;
import java.io.InputStream;
import java.io.OutputStream;
import org.json.JSONObject;

/**
 * Looks for a newer version on the app's web page and installs it over this one.
 * Android accepts an update only if it is signed with the same key, and keeps the app's data.
 */
final class Updater {
    static final String SITE = "https://icewinds.github.io/k53_learners_test/";
    private static final long EVERY = 6 * 3600 * 1000L;

    interface Listener { void onUpdate(String state, String detail, String notes); }

    private static volatile Updater current;
    private final Activity a;
    private final Listener listener;
    private final SharedPreferences prefs;
    private volatile boolean busy;
    private JSONObject found;
    private boolean waitingForPermission;

    Updater(Activity a, Listener l) { this.a = a; listener = l; prefs = a.getSharedPreferences("k53", 0); current = this; }

    void close() { if (current == this) current = null; }

    @SuppressWarnings("deprecation")
    private int installed() throws Exception { return a.getPackageManager().getPackageInfo(a.getPackageName(), 0).versionCode; }

    /** Checks at most every six hours, unless the person asked. */
    void check(final boolean asked) {
        if (busy) return;
        if (!asked && found == null && Math.abs(System.currentTimeMillis() - prefs.getLong("checked", 0)) < EVERY) return;
        busy = true;
        new Thread(new Runnable() { @Override public void run() {
            try {
                JSONObject o = new JSONObject(Download.text(SITE + "version.json?t=" + System.currentTimeMillis()));
                if (o.getInt("code") > installed()) {
                    found = o;
                    listener.onUpdate("available", o.getString("name"), o.optString("notes"));
                } else {
                    found = null;
                    prefs.edit().putLong("checked", System.currentTimeMillis()).apply();
                    if (asked) listener.onUpdate("latest", "", "");
                }
            } catch (Exception e) {
                Log.w("K53", "Update check failed", e);
                if (asked) listener.onUpdate("offline", "", "");
            } finally { busy = false; }
        }}).start();
    }

    /** Called when the app comes back to the front: carry on if the person has just allowed installs. */
    void resume() {
        if (waitingForPermission) {
            waitingForPermission = false;
            if (Build.VERSION.SDK_INT < 26 || a.getPackageManager().canRequestPackageInstalls()) { install(); return; }
            listener.onUpdate("blocked", "", "");
        } else check(false);
    }

    void install() {
        final JSONObject o = found;
        if (o == null) { check(true); return; }
        if (Build.VERSION.SDK_INT >= 26 && !a.getPackageManager().canRequestPackageInstalls()) {
            waitingForPermission = true;
            a.startActivity(new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES, Uri.parse("package:" + a.getPackageName())));
            return;
        }
        if (busy) return;
        busy = true;
        listener.onUpdate("downloading", "0", "");
        new Thread(new Runnable() { @Override public void run() {
            File apk = new File(a.getCacheDir(), "update.apk");
            try {
                Download.file(SITE + "k53-ready.apk?v=" + o.getInt("code"), apk, o.getString("sha256"), new Download.Progress() {
                    @Override public void at(int percent) { listener.onUpdate("downloading", String.valueOf(percent), ""); }
                });
                listener.onUpdate("installing", "", "");
                commit(apk);
            } catch (Exception e) {
                Log.e("K53", "Update failed", e);
                listener.onUpdate("failed", "", "");
            } finally { apk.delete(); busy = false; }
        }}).start();
    }

    private void commit(File apk) throws Exception {
        PackageInstaller pi = a.getPackageManager().getPackageInstaller();
        PackageInstaller.SessionParams sp = new PackageInstaller.SessionParams(PackageInstaller.SessionParams.MODE_FULL_INSTALL);
        sp.setAppPackageName(a.getPackageName());
        if (Build.VERSION.SDK_INT >= 31) sp.setRequireUserAction(PackageInstaller.SessionParams.USER_ACTION_NOT_REQUIRED);
        PackageInstaller.Session s = pi.openSession(pi.createSession(sp));
        try {
            OutputStream out = s.openWrite("app", 0, apk.length());
            InputStream in = new FileInputStream(apk);
            try {
                byte[] b = new byte[65536];
                int n;
                while ((n = in.read(b)) > 0) out.write(b, 0, n);
                s.fsync(out);
            } finally { in.close(); out.close(); }
            // Android adds the result to this intent, so it has to be mutable. It is explicit, so only this app gets it.
            Intent i = new Intent(a, Result.class);
            int f = PendingIntent.FLAG_UPDATE_CURRENT | (Build.VERSION.SDK_INT >= 31 ? PendingIntent.FLAG_MUTABLE : 0);
            s.commit(PendingIntent.getBroadcast(a, 3, i, f).getIntentSender());
        } finally { s.close(); }
    }

    /** Android reports the result of an install here. Not exported, so no other app can send to it. */
    public static class Result extends BroadcastReceiver {
        @Override public void onReceive(Context c, Intent i) {
            int st = i.getIntExtra(PackageInstaller.EXTRA_STATUS, PackageInstaller.STATUS_FAILURE);
            Updater u = current;
            if (st == PackageInstaller.STATUS_PENDING_USER_ACTION) {
                @SuppressWarnings("deprecation") Intent confirm = i.getParcelableExtra(Intent.EXTRA_INTENT);
                if (confirm != null) c.startActivity(confirm.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK));
            } else if (st != PackageInstaller.STATUS_SUCCESS) {
                Log.e("K53", "Install failed: " + i.getStringExtra(PackageInstaller.EXTRA_STATUS_MESSAGE));
                if (u != null) u.listener.onUpdate(st == PackageInstaller.STATUS_FAILURE_ABORTED ? "cancelled" : "failed", "", "");
            }
        }
    }
}
