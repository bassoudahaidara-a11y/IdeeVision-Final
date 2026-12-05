package com.bassouda.vrbridge;

import android.app.*;
import android.os.*;
import android.content.*;
import android.content.pm.*;
import android.graphics.Color;
import android.graphics.Typeface;
import android.graphics.drawable.GradientDrawable;
import android.provider.Settings;
import android.view.*;
import android.widget.*;
import java.util.*;

public class MainActivity extends Activity {
    private LinearLayout root, list;
    private TextView status, modeStatus;
    private boolean touchMode = false;
    private final int bg=Color.rgb(12,18,30), panel=Color.rgb(24,34,52), cyan=Color.rgb(39,205,220);
    private int dp(float n){return (int)(n*getResources().getDisplayMetrics().density+.5f);}
    private GradientDrawable shape(int color,int radius){GradientDrawable d=new GradientDrawable();d.setColor(color);d.setCornerRadius(dp(radius));return d;}
    private TextView text(String s,int size,int color,boolean bold){TextView t=new TextView(this);t.setText(s);t.setTextSize(size);t.setTextColor(color);if(bold)t.setTypeface(Typeface.DEFAULT,Typeface.BOLD);return t;}
    private LinearLayout column(){LinearLayout l=new LinearLayout(this);l.setOrientation(1);return l;}
    private void pad(View v,int a){v.setPadding(dp(a),dp(a),dp(a),dp(a));}
    private TextView button(String label,Runnable action){TextView t=text(label,14,Color.WHITE,true);t.setGravity(Gravity.CENTER);pad(t,14);t.setBackground(shape(cyan,16));t.setOnClickListener(v->action.run());return t;}

    @Override public void onCreate(Bundle b){super.onCreate(b);getWindow().setStatusBarColor(bg);getWindow().setNavigationBarColor(bg);buildUi();}
    private void buildUi(){
        ScrollView scroll=new ScrollView(this);root=column();root.setBackgroundColor(bg);pad(root,18);scroll.addView(root);setContentView(scroll);
        root.addView(text("VR BRIDGE",28,Color.WHITE,true));
        root.addView(text("Bibliothèque et commandes pour jeux VR Android",13,0xFF9EACC2,false));
        TextView banner=text("LES VRAIS JEUX. TES COMMANDES. TON TÉLÉPHONE.",11,cyan,true);pad(banner,12);banner.setBackground(shape(panel,14));
        LinearLayout.LayoutParams bp=new LinearLayout.LayoutParams(-1,-2);bp.topMargin=dp(16);root.addView(banner,bp);

        TextView ct=text("Choisir les commandes",19,Color.WHITE,true);LinearLayout.LayoutParams ctp=new LinearLayout.LayoutParams(-1,-2);ctp.topMargin=dp(22);root.addView(ct,ctp);
        LinearLayout modes=new LinearLayout(this);modes.setOrientation(0);
        LinearLayout.LayoutParams a=new LinearLayout.LayoutParams(0,-2,1);a.rightMargin=dp(6);
        LinearLayout.LayoutParams b=new LinearLayout.LayoutParams(0,-2,1);b.leftMargin=dp(6);
        modes.addView(button("MANETTE PHYSIQUE",()->{touchMode=false;updateMode();}),a);
        modes.addView(button("JOYSTICKS TACTILES",()->{touchMode=true;updateMode();}),b);
        LinearLayout.LayoutParams mp=new LinearLayout.LayoutParams(-1,-2);mp.topMargin=dp(10);root.addView(modes,mp);
        modeStatus=text("",13,0xFFB8C6D9,false);LinearLayout.LayoutParams msp=new LinearLayout.LayoutParams(-1,-2);msp.topMargin=dp(8);root.addView(modeStatus,msp);
        root.addView(button("ACTIVER LE MODE TACTILE",()->{
            getSharedPreferences("vrbridge",MODE_PRIVATE).edit().putBoolean("overlay_enabled",true).apply();
            startActivity(new Intent(Settings.ACTION_ACCESSIBILITY_SETTINGS));
        }));
        LinearLayout.LayoutParams enp=(LinearLayout.LayoutParams)root.getChildAt(root.getChildCount()-1).getLayoutParams();enp.topMargin=dp(10);
        root.addView(button("DÉSACTIVER LES COMMANDES TACTILES",()->{
            getSharedPreferences("vrbridge",MODE_PRIVATE).edit().putBoolean("overlay_enabled",false).apply();
            Toast.makeText(this,"Commandes tactiles désactivées.",Toast.LENGTH_SHORT).show();
        }));

        TextView lt=text("Ma bibliothèque",20,Color.WHITE,true);LinearLayout.LayoutParams ltp=new LinearLayout.LayoutParams(-1,-2);ltp.topMargin=dp(24);root.addView(lt,ltp);
        status=text("Recherche des applications…",13,0xFF9EACC2,false);root.addView(status);
        TextView refresh=button("ACTUALISER",this::loadGames);LinearLayout.LayoutParams rp=new LinearLayout.LayoutParams(-1,-2);rp.topMargin=dp(10);root.addView(refresh,rp);
        list=column();LinearLayout.LayoutParams lip=new LinearLayout.LayoutParams(-1,-2);lip.topMargin=dp(12);root.addView(list,lip);
        TextView disclaimer=text("Important : cette application lance les jeux originaux installés. Un jeu doit déjà prendre en charge Android/VR. La manette doit être reconnue par le jeu. Le mode tactile expérimental envoie des gestes Android ; il ne remplace pas les contrôleurs 6DoF et ne fonctionne pas avec tous les jeux.",12,0xFF9EACC2,false);
        pad(disclaimer,12);disclaimer.setBackground(shape(panel,12));LinearLayout.LayoutParams dpv=new LinearLayout.LayoutParams(-1,-2);dpv.topMargin=dp(18);root.addView(disclaimer,dpv);
        updateMode();loadGames();
    }
    private void updateMode(){modeStatus.setText(touchMode?
        "Mode tactile choisi : active le service d’accessibilité et autorise les commandes pendant un jeu.":
        "Mode manette choisi : connecte une manette Bluetooth ou USB. Le jeu doit accepter ses entrées.");}
    private void loadGames(){
        list.removeAllViews();PackageManager pm=getPackageManager();ArrayList<ApplicationInfo> apps=new ArrayList<>();
        for(ApplicationInfo ai:pm.getInstalledApplications(PackageManager.GET_META_DATA)){
            if(pm.getLaunchIntentForPackage(ai.packageName)!=null&&!ai.packageName.equals(getPackageName()))apps.add(ai);
        }
        Collections.sort(apps,(x,y)->pm.getApplicationLabel(x).toString().compareToIgnoreCase(pm.getApplicationLabel(y).toString()));
        status.setText(apps.size()+" applications lançables. La présence d’un jeu ne garantit pas sa compatibilité VR.");
        for(ApplicationInfo ai:apps){
            String name=pm.getApplicationLabel(ai).toString();boolean maybe=name.toLowerCase().contains("vr")||ai.packageName.toLowerCase().contains("vr");
            LinearLayout row=new LinearLayout(this);row.setOrientation(0);row.setGravity(Gravity.CENTER_VERTICAL);pad(row,12);row.setBackground(shape(panel,14));
            LinearLayout info=column();info.addView(text(name,15,Color.WHITE,true));info.addView(text(ai.packageName+(maybe?" • nom évoquant la VR":""),10,0xFF9EACC2,false));
            row.addView(info,new LinearLayout.LayoutParams(0,-2,1));TextView open=button("LANCER",()->launch(ai.packageName));
            LinearLayout.LayoutParams op=new LinearLayout.LayoutParams(-2,-2);op.leftMargin=dp(8);row.addView(open,op);
            LinearLayout.LayoutParams rowp=new LinearLayout.LayoutParams(-1,-2);rowp.bottomMargin=dp(8);list.addView(row,rowp);
        }
        if(apps.isEmpty())list.addView(text("Aucune application lançable trouvée.",14,Color.WHITE,false));
    }
    private void launch(String pkg){Intent i=getPackageManager().getLaunchIntentForPackage(pkg);if(i==null){Toast.makeText(this,"Application non lançable.",Toast.LENGTH_SHORT).show();return;}try{startActivity(i);}catch(Exception e){Toast.makeText(this,"Impossible de lancer cette application.",Toast.LENGTH_LONG).show();}}
}
