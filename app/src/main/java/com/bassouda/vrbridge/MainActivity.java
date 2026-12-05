package com.bassouda.vrbridge;

import android.app.Activity;
import android.os.Bundle;
import android.graphics.*;
import android.view.*;
import android.view.animation.*;
import android.content.Context;
import android.hardware.*;
import android.widget.*;
import android.graphics.drawable.GradientDrawable;

public class MainActivity extends Activity {
    private GameView game;
    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        getWindow().getDecorView().setSystemUiVisibility(
            View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION |
            View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_LAYOUT_STABLE |
            View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN);
        game = new GameView(this);
        setContentView(game);
    }
    @Override protected void onResume(){super.onResume(); if(game!=null)game.resume();}
    @Override protected void onPause(){if(game!=null)game.pause();super.onPause();}

    private static class GameView extends View implements SensorEventListener {
        private final Paint p=new Paint(3);
        private final SensorManager sensors;
        private final Sensor rotation;
        private float yaw=0,pitch=0,move=0,lookStartX,lookStartY,lastYaw;
        private boolean dragging=false;
        private long start=System.currentTimeMillis();
        private final String[] targets={"PORTE DE SORTIE","CONSOLE CENTRALE","PORTAIL LUMINEUX"};
        private int selected=0;
        GameView(Context c){
            super(c); setLayerType(View.LAYER_TYPE_SOFTWARE,null);
            sensors=(SensorManager)c.getSystemService(Context.SENSOR_SERVICE);
            rotation=sensors.getDefaultSensor(Sensor.TYPE_GAME_ROTATION_VECTOR);
            setFocusable(true);
        }
        void resume(){if(rotation!=null)sensors.registerListener(this,rotation,SensorManager.SENSOR_DELAY_GAME);}
        void pause(){sensors.unregisterListener(this);}
        @Override public void onSensorChanged(SensorEvent e){
            if(e.sensor.getType()==Sensor.TYPE_GAME_ROTATION_VECTOR){
                float[] m=new float[9]; SensorManager.getRotationMatrixFromVector(m,e.values);
                float[] o=new float[3];SensorManager.getOrientation(m,o);
                yaw=(float)Math.toDegrees(o[0]); pitch=(float)Math.toDegrees(o[1]);
                invalidate();
            }
        }
        @Override public void onAccuracyChanged(Sensor s,int a){}
        private void paint(Canvas c,int color){p.setColor(color);p.setStyle(Paint.Style.FILL);p.setStrokeWidth(2);}
        private void line(Canvas c,float x,float y,float x2,float y2,int color,float w){
            p.setColor(color);p.setStrokeWidth(w);p.setStyle(Paint.Style.STROKE);c.drawLine(x,y,x2,y2,p);p.setStyle(Paint.Style.FILL);
        }
        @Override protected void onDraw(Canvas c){
            super.onDraw(c);float w=getWidth(),h=getHeight(),cx=w/2,cy=h*.52f;
            c.drawColor(Color.rgb(5,9,20));
            p.setShader(new LinearGradient(0,0,0,h,0xFF101E3B,0xFF050914,Shader.TileMode.CLAMP));c.drawRect(0,0,w,h,p);p.setShader(null);
            float shift=(float)Math.sin(Math.toRadians(yaw))*w*.16f;
            float horizon=cy+pitch*1.3f;
            paint(c,0xFF162C4B);Path room=new Path();room.moveTo(0,0);room.lineTo(w,0);room.lineTo(cx+shift+100,horizon);room.lineTo(cx+shift-100,horizon);room.close();c.drawPath(room,p);
            paint(c,0xFF0B1528);Path floor=new Path();floor.moveTo(0,h);floor.lineTo(w,h);floor.lineTo(cx+shift+100,horizon);floor.lineTo(cx+shift-100,horizon);floor.close();c.drawPath(floor,p);
            for(int i=-5;i<=5;i++){float x=cx+shift+i*w*.13f;line(c,x,h,x+(cx+shift-x)*.88f,horizon,0xFF1C5273,2);}
            for(int i=1;i<=5;i++){float y=horizon+(h-horizon)*i/6f;line(c,0,y,w,y,0xFF163B58,1);}
            // Central energy gate
            float gx=cx+shift+(float)Math.sin(System.currentTimeMillis()/1500.0)*18;
            p.setColor(0x3327DDF5);c.drawOval(gx-92,horizon-178,gx+92,horizon+28,p);
            p.setStyle(Paint.Style.STROKE);p.setStrokeWidth(7);p.setColor(0xFF35DDF5);c.drawOval(gx-82,horizon-168,gx+82,horizon+18,p);p.setStyle(Paint.Style.FILL);
            p.setShader(new RadialGradient(gx,horizon-70,82,new int[]{0x8835DDF5,0x0035DDF5},null,Shader.TileMode.CLAMP));c.drawOval(gx-80,horizon-166,gx+80,horizon+16,p);p.setShader(null);
            // Side control pillars
            for(int side=-1;side<=1;side+=2){
                float x=cx+shift+side*w*.34f;float top=horizon-100;
                p.setColor(0xFF172D49);c.drawRoundRect(x-36,top,x+36,horizon+35,12,12,p);
                p.setColor(0xFF2AD5E8);c.drawRoundRect(x-26,top+18,x+26,top+23,4,4,p);
                p.setColor(0xFF496B8A);c.drawCircle(x,top+52,9,p);
            }
            // HUD
            p.setColor(0xCC081426);c.drawRoundRect(18,18,Math.min(w-18,350),86,16,16,p);
            p.setColor(Color.WHITE);p.setTextSize(19);p.setTypeface(Typeface.create("sans-serif",Typeface.BOLD));c.drawText("IDÉEVISION • VR",34,47,p);
            p.setTextSize(11);p.setColor(0xFF66DDED);c.drawText("ENVIRONNEMENT 01  |  EXPLORATION",34,68,p);
            p.setColor(0xCC081426);c.drawRoundRect(w-190,20,w-18,66,12,12,p);
            p.setColor(0xFF8FEAF4);p.setTextSize(12);c.drawText("CAP : "+Math.round(yaw)+"°",w-174,48,p);
            p.setColor(0xCC081426);c.drawRoundRect(18,h-76,w-18,h-18,18,18,p);
            p.setColor(Color.WHITE);p.setTextSize(13);c.drawText("GLISSE POUR REGARDER  •  TOUCHE L’ÉCRAN POUR AVANCER",34,h-42,p);
            p.setColor(0xFF35DDF5);p.setTextSize(12);c.drawText("ZONE "+(selected+1)+" : "+targets[selected],34,h-91,p);
            invalidateDelayed();
        }
        private void invalidateDelayed(){postInvalidateDelayed(33);}
        @Override public boolean onTouchEvent(android.view.MotionEvent e){
            float x=e.getX(),y=e.getY();
            switch(e.getAction()){
                case MotionEvent.ACTION_DOWN: dragging=true;lookStartX=x;lookStartY=y;lastYaw=yaw;return true;
                case MotionEvent.ACTION_MOVE:
                    if(dragging){float dx=x-lookStartX,dy=y-lookStartY;yaw=lastYaw-dx*.22f;pitch=Math.max(-35,Math.min(35,pitch+dy*.04f));invalidate();}return true;
                case MotionEvent.ACTION_UP:
                    if(Math.abs(x-lookStartX)<18&&Math.abs(y-lookStartY)<18){selected=(selected+1)%targets.length;Toast.makeText(getContext(),"Zone sélectionnée : "+targets[selected],Toast.LENGTH_SHORT).show();}
                    dragging=false;invalidate();return true;
            }return true;
        }
    }
}