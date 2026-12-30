package za.k53ready.app;

import java.util.Calendar;
import java.util.TimeZone;

/** Works out when the next reminder is due. No Android code, so it can be tested on any computer. */
final class Schedule {
    private Schedule() {}

    /** Next time after now that is at hour:minute on a chosen day. days[0] is Monday. Returns -1 if no day is chosen. */
    static long next(long now, int hour, int minute, boolean[] days, TimeZone zone) {
        for (int i = 0; i <= 7; i++) {
            Calendar c = Calendar.getInstance(zone);
            c.setTimeInMillis(now);
            c.add(Calendar.DAY_OF_YEAR, i);
            c.set(Calendar.HOUR_OF_DAY, hour);
            c.set(Calendar.MINUTE, minute);
            c.set(Calendar.SECOND, 0);
            c.set(Calendar.MILLISECOND, 0);
            if (c.getTimeInMillis() > now && days[(c.get(Calendar.DAY_OF_WEEK) + 5) % 7]) return c.getTimeInMillis();
        }
        return -1;
    }

    static String day(long now, TimeZone zone) {
        Calendar c = Calendar.getInstance(zone);
        c.setTimeInMillis(now);
        return String.format(java.util.Locale.ROOT, "%04d-%02d-%02d", c.get(Calendar.YEAR), c.get(Calendar.MONTH) + 1, c.get(Calendar.DAY_OF_MONTH));
    }

    /** Whole days from one yyyy-mm-dd date to another. */
    static int daysBetween(String from, String to) {
        return (int) Math.round((utc(to) - utc(from)) / 86400000.0);
    }

    private static long utc(String s) {
        Calendar c = Calendar.getInstance(TimeZone.getTimeZone("UTC"));
        c.clear();
        c.set(Integer.parseInt(s.substring(0, 4)), Integer.parseInt(s.substring(5, 7)) - 1, Integer.parseInt(s.substring(8, 10)));
        return c.getTimeInMillis();
    }

    /** {title, text} of a reminder, or null when no reminder should be shown today. */
    static String[] message(String name, String today, String testDate, String goalDate, int streak, boolean nudge) {
        if (today.equals(goalDate)) return null;
        int left = testDate.isEmpty() ? -1 : daysBetween(today, testDate);
        if (!testDate.isEmpty() && left < 0) return null;
        String who = name.isEmpty() ? "" : ", " + name;
        if (left == 0) return nudge ? null : new String[]{"Today is test day" + who, "Read every question twice. Good luck!"};
        if (left == 1) return new String[]{"Your test is tomorrow" + who, "Do a light review, pack your documents and sleep early."};
        String title = left > 0 ? left + " days to your learner's test" : "Time to practise" + who;
        String text = nudge
            ? (streak > 0 ? "A few questions now will keep your " + streak + "-day streak alive." : "There is still time for a few questions today.")
            : "Today's lesson and questions are ready" + who + ".";
        return new String[]{title, text};
    }
}
