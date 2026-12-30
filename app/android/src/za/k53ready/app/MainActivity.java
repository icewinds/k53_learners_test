package za.k53ready.app;

import android.Manifest;
import android.app.Activity;
import android.app.NotificationManager;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.content.res.Configuration;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.provider.Settings;
import android.view.HapticFeedbackConstants;
import android.view.View;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebResourceRequest;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import org.json.JSONObject;

/** Hosts the app's screens (in assets) and gives them storage, reminders and sharing. */
public class MainActivity extends Activity {
    private WebView web;
    private SharedPreferences prefs;
    private Updater updater;

    @Override protected void onCreate(Bundle state) {
        super.onCreate(state);
        prefs = getSharedPreferences("k53", 0);
        web = new WebView(this);
        web.getSettings().setJavaScriptEnabled(true);
        web.getSettings().setTextZoom(Math.min(130, Math.round(100 * getResources().getConfiguration().fontScale)));
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        web.setBackgroundColor(night() ? 0xFF0F1513 : 0xFFE9EEEC);
        web.addJavascriptInterface(new Bridge(), "Android");
        web.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                Uri u = r.getUrl();
                if ("https".equals(u.getScheme())) {
                    try { startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (Exception e) { /* no browser */ }
                }
                return true;
            }
        });
        setContentView(web);
        web.loadUrl("file:///android_asset/index.html");
        ReminderReceiver.reschedule(this);
        updater = new Updater(this, new Updater.Listener() {
            @Override public void onUpdate(final String state, final String detail, final String notes) {
                runOnUiThread(new Runnable() { @Override public void run() {
                    if (!isDestroyed()) js("window.appUpdate&&appUpdate(" + JSONObject.quote(state) + "," + JSONObject.quote(detail) + "," + JSONObject.quote(notes) + ")", null);
                }});
            }
        });
    }

    private boolean night() {
        return (getResources().getConfiguration().uiMode & Configuration.UI_MODE_NIGHT_MASK) == Configuration.UI_MODE_NIGHT_YES;
    }

    private void js(String s, ValueCallback<String> cb) { web.evaluateJavascript(s, cb); }

    @Override protected void onResume() { super.onResume(); web.onResume(); js("window.appResume&&appResume()", null); updater.resume(); }
    @Override protected void onPause() { web.onPause(); super.onPause(); }
    @Override protected void onDestroy() { updater.close(); web.destroy(); super.onDestroy(); }
    @Override public void onConfigurationChanged(Configuration c) { super.onConfigurationChanged(c); js("window.appResume&&appResume()", null); }
    @Override public void onRequestPermissionsResult(int code, String[] p, int[] r) { js("window.appResume&&appResume()", null); }

    @Override public void onBackPressed() {
        js("window.appBack?appBack():false", new ValueCallback<String>() {
            @Override public void onReceiveValue(String handled) { if (!"true".equals(handled)) moveTaskToBack(true); }
        });
    }

    private final class Bridge {
        @JavascriptInterface public String load() { return prefs.getString("data", ""); }
        @JavascriptInterface public void save(String s) { prefs.edit().putString("data", s).apply(); }
        @JavascriptInterface public void sync(String s) {
            prefs.edit().putString("reminder", s).commit();
            ReminderReceiver.reschedule(MainActivity.this);
        }
        @JavascriptInterface public boolean canNotify() {
            return ((NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE)).areNotificationsEnabled();
        }
        @JavascriptInterface public void askNotify() {
            runOnUiThread(new Runnable() { @Override public void run() {
                boolean asked = prefs.getBoolean("asked", false);
                if (Build.VERSION.SDK_INT >= 33 && checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED
                        && (!asked || shouldShowRequestPermissionRationale(Manifest.permission.POST_NOTIFICATIONS))) {
                    prefs.edit().putBoolean("asked", true).apply();
                    requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS}, 1);
                } else {
                    Intent i = Build.VERSION.SDK_INT >= 26
                        ? new Intent(Settings.ACTION_APP_NOTIFICATION_SETTINGS).putExtra(Settings.EXTRA_APP_PACKAGE, getPackageName())
                        : new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.parse("package:" + getPackageName()));
                    startActivity(i);
                }
            }});
        }
        @JavascriptInterface public void testNote() {
            ReminderReceiver.show(MainActivity.this, "Reminders are working", "This is how your daily reminder will look.");
        }
        @JavascriptInterface public void share(String t) {
            startActivity(Intent.createChooser(new Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_TEXT, t), "Share my progress"));
        }
        @JavascriptInterface public void checkUpdate() { updater.check(true); }
        @JavascriptInterface public void installUpdate() {
            runOnUiThread(new Runnable() { @Override public void run() { updater.install(); } });
        }
        @JavascriptInterface public boolean night() { return MainActivity.this.night(); }
        @JavascriptInterface public void buzz(final boolean ok) {
            runOnUiThread(new Runnable() { @Override public void run() {
                web.performHapticFeedback(ok ? HapticFeedbackConstants.VIRTUAL_KEY : HapticFeedbackConstants.LONG_PRESS);
            }});
        }
        @JavascriptInterface public void bars(final boolean dark) {
            runOnUiThread(new Runnable() { @Override public void run() {
                int bg = dark ? 0xFF0F1513 : 0xFFE9EEEC;
                web.setBackgroundColor(bg);
                getWindow().setStatusBarColor(bg);
                int f = dark ? 0 : View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR;
                if (Build.VERSION.SDK_INT >= 26) {
                    getWindow().setNavigationBarColor(dark ? 0xFF19221F : 0xFFFFFFFF);
                    if (!dark) f |= View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR;
                }
                getWindow().getDecorView().setSystemUiVisibility(f);
            }});
        }
        @JavascriptInterface public String version() {
            try { return getPackageManager().getPackageInfo(getPackageName(), 0).versionName; } catch (Exception e) { return ""; }
        }
    }
}
