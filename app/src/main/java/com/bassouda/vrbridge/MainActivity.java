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
    private final int bg = Color.rgb(12,18,30), panel = Color.rgb(24,34,52), cyan = Color.rgb(39,205,220);
    private int dp(float n) { return (int)(n * getResources().getDisplayMetrics().density + .5f); }

    @Override public void onCreate(Bundle b) {
        super.onCreate(b);
        getWindow().setStatusBarColor(bg); getWindow().setNavigationBarColor(bg);
        getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_LAYOUT_STABLE);
        buildUi();
    }

    private GradientDrawable shape(int color, int radius) {
        GradientDrawable d = new GradientDrawable(); d.setColor(color); d.setCornerRadius(dp(radius)); return d;
    }
    private TextView text(String s, int size, int color, boolean bold) {
        TextView t = new TextView(this); t.setText(s); t.setTextSize(size); t.setTextColor(color);
        if (bold) t.setTypeface(Typeface.DEFAULT, Typeface.BOLD); return t;
    }
    private LinearLayout column() { LinearLayout l = new LinearLayout(this); l.setOrientation(1); return l; }
    private void pad(View v, int a) { v.setPadding(dp(a),dp(a),dp(a),dp(a)); }
    private TextView button(String label, Runnable action) {
        TextView t = text(label, 15, Color.WHITE, true); t.setGravity(Gravity.CENTER); pad(t,14);
        t.setBackground(shape(cyan,16)); t.setOnClickListener(v -> action.run()); return t;
    }
    private void buildUi() {
        ScrollView scroll = new ScrollView(this); root = column(); root.setBackgroundColor(bg); pad(root,18);
        scroll.addView(root); setContentView(scroll);
        TextView brand = text("VR BRIDGE", 27, Color.WHITE, true);
        TextView sub = text("Lanceur et commandes pour jeux VR Android", 13, 0xFF9EACC2, false);
        root.addView(brand); root.addView(sub);
        TextView note = text("JOUER AUX VRAIS JEUX • PAS DE JEUX INVENTÉS", 11, cyan, true);
        pad(note,12); note.setBackground(shape(panel,14)); LinearLayout.LayoutParams np = new LinearLayout.LayoutParams(-1,-2); np.topMargin=dp(16); root.addView(note,np);

        TextView controlsTitle = text("Mode de commande",18,Color.WHITE,true);
        LinearLayout.LayoutParams tp = new LinearLayout.LayoutParams(-1,-2); tp.topMargin=dp(22); root.addView(controlsTitle,tp);
        LinearLayout modes = new LinearLayout(this); modes.setOrientation(0);
        TextView gamepad = button("MANETTE", () -> { touchMode=false; updateMode(); });
        TextView touch = button("JOYSTICKS TACTILES", () -> { touchMode=true; updateMode(); });
        LinearLayout.LayoutParams mp = new LinearLayout.LayoutParams(0,-2,1); mp.rightMargin=dp(6);
        modes.addView(gamepad,mp); LinearLayout.LayoutParams mp2 = new LinearLayout.LayoutParams(0,-2,1); mp2.leftMargin=dp(6); modes.addView(touch,mp2);
        LinearLayout.LayoutParams modeP = new LinearLayout.LayoutParams(-1,-2); modeP.topMargin=dp(10); root.addView(modes,modeP);
        modeStatus = text("",13,0xFFB8C6D9,false); LinearLayout.LayoutParams ms=new LinearLayout.LayoutParams(-1,-2); ms.topMargin=dp(8); root.addView(modeStatus,ms);
        TextView access = button("CONFIGURER LES COMMANDES TACTILES", () -> startActivity(new Intent(Settings.ACTION_ACCESSIBILITY_SETTINGS)));
        LinearLayout.LayoutParams ap = new LinearLayout.LayoutParams(-1,-2); ap.topMargin=dp(12); root.addView(access,ap);

        TextView libraryTitle = text("Ma bibliothèque",20,Color.WHITE,true);
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(-1,-2); lp.topMargin=dp(24); root.addView(libraryTitle,lp);
        status = text("Recherche des applications installées…",13,0xFF9EACC2,false);
        root.addView(status);
        TextView refresh = button("ACTUALISER LA BIBLIOTHÈQUE", this::loadGames);
        LinearLayout.LayoutParams rp = new LinearLayout.LayoutParams(-1,-2); rp.topMargin=dp(10); root.addView(refresh,rp);
        list=column(); LinearLayout.LayoutParams listP=new LinearLayout.LayoutParams(-1,-2); listP.topMargin=dp(12); root.addView(list,listP);
        TextView disclaimer=text("Compatibilité : un jeu doit déjà prendre en charge Android/VR et les commandes utilisées. VR Bridge ne convertit pas un jeu ordinaire en jeu VR et ne peut pas garantir le fonctionnement de tous les titres.",12,0xFF9EACC2,false);
        pad(disclaimer,12); disclaimer.setBackground(shape(panel,12)); LinearLayout.LayoutParams dp=new LinearLayout.LayoutParams(-1,-2); dp.topMargin=dp(18); root.addView(disclaimer,dp);
        updateMode(); loadGames();
    }
    private void updateMode() {
        modeStatus.setText(touchMode ? "Mode tactile sélectionné. Active le service d’accessibilité pour afficher les commandes dans les jeux compatibles." :
            "Mode manette sélectionné. Connecte une manette Bluetooth/USB ; le jeu doit reconnaître cette manette.");
    }
    private void loadGames() {
        list.removeAllViews();
        PackageManager pm=getPackageManager();
        ArrayList<ApplicationInfo> apps=new ArrayList<>();
        for(ApplicationInfo ai:pm.getInstalledApplications(PackageManager.GET_META_DATA)) {
            if(pm.getLaunchIntentForPackage(ai.packageName)!=null && !ai.packageName.equals(getPackageName())) apps.add(ai);
        }
        Collections.sort(apps,(a,b)->pm.getApplicationLabel(a).toString().compareToIgnoreCase(pm.getApplicationLabel(b).toString()));
        status.setText(apps.size()+" applications lançables trouvées. Les jeux VR sont à vérifier individuellement.");
        int shown=0;
        for(ApplicationInfo ai:apps) {
            String name=pm.getApplicationLabel(ai).toString();
            boolean maybe=name.toLowerCase().contains("vr") || ai.packageName.toLowerCase().contains("vr");
            LinearLayout row=new LinearLayout(this); row.setOrientation(0); row.setGravity(Gravity.CENTER_VERTICAL); pad(row,12); row.setBackground(shape(panel,14));
            LinearLayout info=column(); TextView title=text(name,15,Color.WHITE,true); TextView pkg=text(ai.packageName+(maybe?"  • nom évoquant la VR":""),10,0xFF9EACC2,false); info.addView(title); info.addView(pkg);
            row.addView(info,new LinearLayout.LayoutParams(0,-2,1));
            TextView launch=button("OUVRIR",()->launch(ai.packageName)); LinearLayout.LayoutParams bp=new LinearLayout.LayoutParams(-2,-2); bp.leftMargin=dp(8); row.addView(launch,bp);
            LinearLayout.LayoutParams rowp=new LinearLayout.LayoutParams(-1,-2); rowp.bottomMargin=dp(8); list.addView(row,rowp); shown++;
        }
        if(shown==0) list.addView(text("Aucune application lançable trouvée.",14,Color.WHITE,false));
    }
    private void launch(String pkg) {
        Intent i=getPackageManager().getLaunchIntentForPackage(pkg);
        if(i==null){ Toast.makeText(this,"Cette application ne possède pas de lanceur.",Toast.LENGTH_SHORT).show(); return; }
        try { startActivity(i); } catch(Exception e) { Toast.makeText(this,"Impossible de lancer cette application.",Toast.LENGTH_LONG).show(); }
    }
    @Override public boolean onKeyDown(int keyCode, KeyEvent event) {
        if(event.getSource()==InputDevice.SOURCE_GAMEPAD || event.getSource()==InputDevice.SOURCE_JOYSTICK) {
            Toast.makeText(this,"Manette détectée : "+KeyEvent.keyCodeToString(keyCode),Toast.LENGTH_SHORT).show();
            return true;
        }
        return super.onKeyDown(keyCode,event);
    }
}
