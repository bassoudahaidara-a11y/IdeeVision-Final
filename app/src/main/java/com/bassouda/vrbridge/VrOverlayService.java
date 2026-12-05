package com.bassouda.vrbridge;

import android.accessibilityservice.AccessibilityService;
import android.accessibilityservice.GestureDescription;
import android.graphics.*;
import android.graphics.drawable.*;
import android.os.*;
import android.view.*;
import android.view.accessibility.AccessibilityEvent;

public class VrOverlayService extends AccessibilityService {
    private WindowManager wm; private PadView pad;
    @Override public void onServiceConnected() {
        super.onServiceConnected(); wm=(WindowManager)getSystemService(WINDOW_SERVICE);
        pad=new PadView(); WindowManager.LayoutParams p=new WindowManager.LayoutParams(
            WindowManager.LayoutParams.MATCH_PARENT,WindowManager.LayoutParams.MATCH_PARENT,
            WindowManager.LayoutParams.TYPE_ACCESSIBILITY_OVERLAY,
            WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE | WindowManager.LayoutParams.FLAG_LAYOUT_IN_SCREEN,
            PixelFormat.TRANSLUCENT);
        try { wm.addView(pad,p); } catch(Exception ignored) {}
    }
    @Override public void onAccessibilityEvent(AccessibilityEvent event) {}
    @Override public void onInterrupt() {}
    @Override public boolean onKeyEvent(KeyEvent event) { return false; }
    @Override public void onDestroy() { if(wm!=null && pad!=null) try{wm.removeView(pad);}catch(Exception ignored){} super.onDestroy(); }

    private void tap(float x,float y) {
        Path path=new Path(); path.moveTo(x,y);
        GestureDescription.StrokeDescription stroke=new GestureDescription.StrokeDescription(path,0,80);
        dispatchGesture(new GestureDescription.Builder().addStroke(stroke).build(),null,null);
    }
    private class PadView extends View {
        Paint p=new Paint(3); float downX,downY; boolean active=false; int w,h;
        PadView(){super(VrOverlayService.this);setLayerType(View.LAYER_TYPE_SOFTWARE,null);}
        @Override protected void onDraw(Canvas c) {
            w=getWidth(); h=getHeight();
            p.setColor(0x5539D5E5); p.setStyle(Paint.Style.FILL);
            c.drawCircle(w*.16f,h*.78f,Math.min(w,h)*.105f,p);
            p.setColor(0xCCFFFFFF); p.setStyle(Paint.Style.STROKE); p.setStrokeWidth(3);
            c.drawCircle(w*.16f,h*.78f,Math.min(w,h)*.105f,p);
            p.setStyle(Paint.Style.FILL); p.setColor(0xAAFFFFFF); c.drawCircle(w*.16f,h*.78f,Math.min(w,h)*.035f,p);
            String[] labels={"A","B","X","Y"}; float[][] pts={{.84f,.72f},{.92f,.62f},{.76f,.62f},{.84f,.52f}};
            for(int i=0;i<4;i++){p.setColor(0x8839D5E5); c.drawCircle(w*pts[i][0],h*pts[i][1],Math.min(w,h)*.045f,p); p.setColor(Color.WHITE); p.setTextSize(18); p.setTextAlign(Paint.Align.CENTER); c.drawText(labels[i],w*pts[i][0],h*pts[i][1]+6,p);}
        }
        @Override public boolean onTouchEvent(android.view.MotionEvent e) {
            float x=e.getX(), y=e.getY(); int a=e.getActionMasked();
            if(x<w*.36f && y>h*.58f) {
                if(a==MotionEvent.ACTION_DOWN || a==MotionEvent.ACTION_MOVE) { tap(w*.16f,h*.78f); return true; }
                return true;
            }
            if(x>w*.70f && y>h*.43f) {
                if(a==MotionEvent.ACTION_DOWN) { tap(x,y); return true; }
                return true;
            }
            return false;
        }
    }
}
