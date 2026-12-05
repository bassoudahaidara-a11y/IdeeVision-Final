package com.bassouda.vrbridge;

import android.accessibilityservice.AccessibilityService;
import android.accessibilityservice.GestureDescription;
import android.graphics.*;
import android.os.*;
import android.view.*;
import android.view.accessibility.AccessibilityEvent;

public class VrOverlayService extends AccessibilityService {
    private WindowManager wm; private PadView pad; private boolean shown=false;
    @Override public void onServiceConnected(){super.onServiceConnected();wm=(WindowManager)getSystemService(WINDOW_SERVICE);}
    @Override public void onAccessibilityEvent(AccessibilityEvent e){
        if(e==null||e.getPackageName()==null)return;
        boolean enabled=getSharedPreferences("vrbridge",MODE_PRIVATE).getBoolean("overlay_enabled",false);
        boolean inOtherApp=!getPackageName().contentEquals(e.getPackageName());
        if(enabled&&inOtherApp)showOverlay();else hideOverlay();
    }
    private void showOverlay(){
        if(shown||wm==null)return;
        pad=new PadView();
        WindowManager.LayoutParams p=new WindowManager.LayoutParams(WindowManager.LayoutParams.MATCH_PARENT,WindowManager.LayoutParams.MATCH_PARENT,
            WindowManager.LayoutParams.TYPE_ACCESSIBILITY_OVERLAY,
            WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE|WindowManager.LayoutParams.FLAG_LAYOUT_IN_SCREEN|WindowManager.LayoutParams.FLAG_NOT_TOUCH_MODAL,
            PixelFormat.TRANSLUCENT);
        try{wm.addView(pad,p);shown=true;}catch(Exception ignored){}
    }
    private void hideOverlay(){if(shown&&wm!=null&&pad!=null){try{wm.removeView(pad);}catch(Exception ignored){}shown=false;pad=null;}}
    @Override public void onInterrupt(){}
    @Override public boolean onKeyEvent(KeyEvent e){return false;}
    @Override public void onDestroy(){hideOverlay();super.onDestroy();}

    private void gesture(float sx,float sy,float ex,float ey,long duration){
        Path path=new Path();path.moveTo(sx,sy);path.lineTo(ex,ey);
        GestureDescription.StrokeDescription stroke=new GestureDescription.StrokeDescription(path,0,Math.max(80,duration));
        dispatchGesture(new GestureDescription.Builder().addStroke(stroke).build(),null,null);
    }
    private void tap(float x,float y){Path p=new Path();p.moveTo(x,y);dispatchGesture(new GestureDescription.Builder().addStroke(new GestureDescription.StrokeDescription(p,0,90)).build(),null,null);}

    private class PadView extends View{
        Paint p=new Paint(3);float w,h,leftX,leftY,rightX,rightY;boolean left=false,right=false;
        PadView(){super(VrOverlayService.this);setLayerType(View.LAYER_TYPE_SOFTWARE,null);}
        private void circle(Canvas c,float x,float y,float r,int color,boolean stroke){p.setColor(color);p.setStyle(stroke?Paint.Style.STROKE:Paint.Style.FILL);p.setStrokeWidth(3);c.drawCircle(x,y,r,p);}
        @Override protected void onDraw(Canvas c){
            w=getWidth();h=getHeight();float r=Math.min(w,h)*.105f;
            circle(c,w*.15f,h*.78f,r,0x5539D5E5,false);circle(c,w*.15f,h*.78f,r,0xCCFFFFFF,true);
            circle(c,left?w*.15f+leftX: w*.15f,left?h*.78f+leftY:h*.78f,r*.32f,0xCCFFFFFF,false);
            circle(c,w*.69f,h*.78f,r,0x5539D5E5,false);circle(c,w*.69f,h*.78f,r,0xCCFFFFFF,true);
            circle(c,right?w*.69f+rightX:w*.69f,right?h*.78f+rightY:h*.78f,r*.32f,0xCCFFFFFF,false);
            String[] labels={"A","B","X","Y"};float[][] pts={{.88f,.72f},{.95f,.62f},{.81f,.62f},{.88f,.52f}};
            for(int i=0;i<4;i++){circle(c,w*pts[i][0],h*pts[i][1],r*.38f,0xAA26C6DA,false);p.setColor(Color.WHITE);p.setTextSize(17);p.setTextAlign(Paint.Align.CENTER);c.drawText(labels[i],w*pts[i][0],h*pts[i][1]+6,p);}
        }
        @Override public boolean onTouchEvent(MotionEvent e){
            float x=e.getX(),y=e.getY();int a=e.getActionMasked();float r=Math.min(w,h)*.105f;
            if(a==MotionEvent.ACTION_DOWN){
                if(x<w*.31f&&y>h*.57f){left=true;leftX=0;leftY=0;invalidate();gesture(w*.15f,h*.78f,w*.15f,h*.78f,100);return true;}
                if(x>w*.57f&&x<w*.78f&&y>h*.57f){right=true;rightX=0;rightY=0;invalidate();gesture(w*.69f,h*.78f,w*.69f,h*.78f,100);return true;}
                if(x>w*.77f&&y>h*.43f){tap(x,y);return true;}
                return false;
            }
            if(a==MotionEvent.ACTION_MOVE){
                if(left){leftX=Math.max(-r,Math.min(r,x-w*.15f));leftY=Math.max(-r,Math.min(r,y-h*.78f));invalidate();gesture(w*.15f,h*.78f,w*.15f+leftX,h*.78f+leftY,110);return true;}
                if(right){rightX=Math.max(-r,Math.min(r,x-w*.69f));rightY=Math.max(-r,Math.min(r,y-h*.78f));invalidate();gesture(w*.69f,h*.78f,w*.69f+rightX,h*.78f+rightY,110);return true;}
            }
            if(a==MotionEvent.ACTION_UP||a==MotionEvent.ACTION_CANCEL){left=false;right=false;leftX=leftY=rightX=rightY=0;invalidate();return true;}
            return left||right;
        }
    }
}
