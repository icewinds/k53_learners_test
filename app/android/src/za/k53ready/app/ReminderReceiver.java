package za.k53ready.app;

import android.app.AlarmManager;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.os.Build;
import java.util.TimeZone;
import org.json.JSONArray;
import org.json.JSONObject;

/** Shows the daily reminder and the evening nudge, and sets the next ones (also after a restart). */
public class ReminderReceiver extends BroadcastReceiver {
    private static final String CHANNEL = "daily";
    static final String KIND = "kind";

    @Override public void onReceive(Context c, Intent i) {
        String kind = i.getStringExtra(KIND);
        if (kind != null) {
            try {
                JSONObject o = config(c);
                String[] m = Schedule.message(o.optString("name"), Schedule.day(System.currentTimeMillis(), TimeZone.getDefault()),
                    o.optString("testDate"), o.optString("goalDate"), o.optInt("streak"), "nudge".equals(kind));
                if (o.optBoolean("on") && m != null) show(c, m[0], m[1]);
            } catch (Exception e) {
                android.util.Log.e("K53", "Reminder failed", e);
            }
        }
        reschedule(c);
    }

    static JSONObject config(Context c) {
        try { return new JSONObject(c.getSharedPreferences("k53", 0).getString("reminder", "{}")); }
        catch (Exception e) { return new JSONObject(); }
    }

    static void reschedule(Context c) {
        JSONObject o = config(c);
        boolean on = o.optBoolean("on");
        boolean[] days = new boolean[7];
        JSONArray a = o.optJSONArray("days");
        for (int i = 0; i < 7; i++) days[i] = a == null || a.optInt(i) == 1;
        set(c, "daily", 1, on, o.optInt("h", 17), o.optInt("m", 0), days);
        set(c, "nudge", 2, on && o.optBoolean("nudge") && o.optInt("h", 17) < 20, 20, 0, days);
    }

    private static void set(Context c, String kind, int code, boolean on, int h, int m, boolean[] days) {
        AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
        PendingIntent pi = PendingIntent.getBroadcast(c, code, new Intent(c, ReminderReceiver.class).putExtra(KIND, kind),
            PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        am.cancel(pi);
        long at = on ? Schedule.next(System.currentTimeMillis(), h, m, days, TimeZone.getDefault()) : -1;
        if (at > 0) am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, pi);
    }

    static void show(Context c, String title, String text) {
        NotificationManager nm = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
        Notification.Builder b;
        if (Build.VERSION.SDK_INT >= 26) {
            nm.createNotificationChannel(new NotificationChannel(CHANNEL, "Study reminders", NotificationManager.IMPORTANCE_HIGH));
            b = new Notification.Builder(c, CHANNEL);
        } else {
            b = new Notification.Builder(c).setDefaults(Notification.DEFAULT_ALL).setPriority(Notification.PRIORITY_HIGH);
        }
        PendingIntent open = PendingIntent.getActivity(c, 0, new Intent(c, MainActivity.class).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK),
            PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        nm.notify(1, b.setSmallIcon(R.drawable.ic_note).setColor(0xFF005A3C).setContentTitle(title).setContentText(text)
            .setStyle(new Notification.BigTextStyle().bigText(text)).setContentIntent(open).setAutoCancel(true).build());
    }
}
