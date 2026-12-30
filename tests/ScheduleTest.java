package za.k53ready.app;
import java.util.*;
public class ScheduleTest{static void ok(String n,boolean c){System.out.println((c?"PASS ":"FAIL ")+n);if(!c)System.exit(1);}
static long t(String z,int...a){Calendar c=Calendar.getInstance(TimeZone.getTimeZone(z));c.clear();c.set(a[0],a[1]-1,a[2],a[3],a[4]);return c.getTimeInMillis();}
public static void main(String[] x){String z="Africa/Johannesburg";TimeZone q=TimeZone.getTimeZone(z);boolean[] all={true,true,true,true,true,true,true};boolean[] mon={true,false,false,false,false,false,false};
ok("later today",Schedule.next(t(z,2027,1,5,9,0),17,0,all,q)==t(z,2027,1,5,17,0));
ok("exactly now goes to tomorrow",Schedule.next(t(z,2027,1,5,17,0),17,0,all,q)==t(z,2027,1,6,17,0));
ok("year end",Schedule.next(t(z,2026,12,31,18,0),17,0,all,q)==t(z,2027,1,1,17,0));
ok("monday only",Schedule.next(t(z,2027,1,4,18,0),17,0,mon,q)==t(z,2027,1,11,17,0));
ok("no days",Schedule.next(0,1,1,new boolean[7],q)==-1);
ok("day count",Schedule.daysBetween("2026-12-30","2027-02-13")==45);
ok("quiet when goal done",Schedule.message("A","2027-01-05","2027-02-01","2027-01-05",3,false)==null);
ok("quiet after test",Schedule.message("A","2027-02-02","2027-02-01","",3,false)==null);
ok("countdown",Schedule.message("A","2027-01-05","2027-02-01","",3,true)[0].startsWith("27 days"));
ok("test eve",Schedule.message("A","2027-01-31","2027-02-01","",3,true)[0].contains("tomorrow"));
ok("no date",Schedule.message("A","2027-01-31","","",0,false)[0].equals("Time to practise, A"));}}
