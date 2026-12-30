package za.k53ready.app;
import com.sun.net.httpserver.*;import java.io.*;import java.net.*;import java.nio.file.*;import java.security.*;
public class DownloadTest{public static void main(String[] a)throws Exception{Thread.setDefaultUncaughtExceptionHandler((x,e)->{e.printStackTrace();System.exit(1);});byte[] d=new byte[300000];new java.util.Random(1).nextBytes(d);StringBuilder h=new StringBuilder();for(byte b:MessageDigest.getInstance("SHA-256").digest(d))h.append(String.format("%02x",b));
HttpServer s=HttpServer.create(new InetSocketAddress("127.0.0.1",0),0);s.createContext("/a",x->{x.sendResponseHeaders(200,d.length);x.getResponseBody().write(d);x.close();});s.createContext("/v",x->{x.sendResponseHeaders(200,2);x.getResponseBody().write("{}".getBytes());x.close();});s.start();
String u="http://127.0.0.1:"+s.getAddress().getPort();File f=File.createTempFile("k53","");int[] last={0};Download.file(u+"/a?v=2",f,h.toString(),p->last[0]=p);
ok("download",java.util.Arrays.equals(d,Files.readAllBytes(f.toPath()))&&last[0]==100);
boolean t=false;try{Download.file(u+"/a",f,"00",null);}catch(IOException e){t=true;}ok("tampered file refused and deleted",t&&!f.exists());
t=false;try{Download.text(u+"/none");}catch(IOException e){t=true;}ok("missing page",t);ok("text",Download.text(u+"/v").equals("{}"));s.stop(0);System.exit(0);}
static void ok(String n,boolean c){System.out.println((c?"PASS ":"FAIL ")+n);if(!c)System.exit(1);}}
