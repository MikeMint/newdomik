<script setup lang="ts">
</script>

<template>
  <div class="cameras-grid">
    <div class="camera-box">
      <div class="cam-bg" style="background:linear-gradient(160deg,#1a2a1a 0%,#0d1a0d 50%,#1a1a0d 100%)">
        <div class="cam-placeholder">
          <i class="fas fa-tree cam-ico"></i>
          <div class="cam-ph-label">Участок</div>
        </div>
      </div>
      <div class="cam-badge">
        <div class="live-dot"></div>
        <span class="cam-badge-text">LIVE</span>
      </div>
      <div class="cam-model">Hikvision DS-2CV</div>
      <div class="cam-info">
        <div class="cam-name">Участок — вход</div>
        <div class="cam-sub">1080p · ИК 30м · IP67</div>
      </div>
    </div>

    <div class="camera-box">
      <div class="cam-bg" style="background:linear-gradient(160deg,#1a1a2a 0%,#0d0d1a 50%,#1a0d1a 100%)">
        <div class="cam-placeholder">
          <i class="fas fa-door-open cam-ico"></i>
          <div class="cam-ph-label">Видеозвонок</div>
        </div>
      </div>
      <div class="cam-badge">
        <div class="live-dot"></div>
        <span class="cam-badge-text">LIVE</span>
      </div>
      <div class="cam-model">Reolink 2K</div>
      <div class="cam-info">
        <div class="cam-name">Видеозвонок</div>
        <div class="cam-sub">2K · 180° · Wi-Fi</div>
      </div>
    </div>

    <div class="camera-box cam-ir">
      <div class="cam-bg" style="background:linear-gradient(160deg,#0a1a0a 0%,#050a05 50%,#0a0a0a 100%)">
        <div class="cam-placeholder">
          <i class="fas fa-fire cam-ico ir"></i>
          <div class="cam-ph-label ir">Котельная</div>
        </div>
      </div>
      <div class="cam-ir-overlay"></div>
      <div class="cam-ir-vignette"></div>
      <div class="cam-badge">
        <div class="live-dot rec"></div>
        <span class="cam-badge-text rec">REC</span>
      </div>
      <div class="cam-model ir">CAM-03</div>
      <div class="cam-info">
        <div class="cam-name ir">Котельная — ИК</div>
        <div class="cam-sub ir">Датчик движения · 24/7</div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.cameras-grid{display:grid;gap:10px;grid-template-columns:repeat(3,minmax(0,1fr))}
@media(max-width:640px){.cameras-grid{grid-template-columns:1fr}}
.camera-box{border-radius:12px;overflow:hidden;position:relative;aspect-ratio:16/10;background:#0a0a0a}
.cam-bg{width:100%;height:100%;display:flex;align-items:center;justify-content:center}
.cam-placeholder{text-align:center}
.cam-ico{font-size:40px;color:rgba(255,255,255,.06)}
.cam-ico.ir{color:rgba(0,255,80,.05)}
.cam-ph-label{font-size:10px;color:rgba(255,255,255,.1);margin-top:6px}
.cam-ph-label.ir{color:rgba(0,255,80,.08)}
.cam-ir-overlay{position:absolute;inset:0;background:repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(0,255,80,.03) 2px,rgba(0,255,80,.03) 4px);pointer-events:none}
.cam-ir-vignette{position:absolute;inset:0;background:radial-gradient(ellipse at center,transparent 50%,rgba(0,0,0,.5) 100%);pointer-events:none}
.cam-badge{position:absolute;top:10px;left:10px;display:flex;align-items:center;gap:6px;background:rgba(0,0,0,.6);backdrop-filter:blur(4px);padding:3px 8px;border-radius:6px}
.cam-badge-text{font-size:9px;color:#fff;font-weight:600}
.cam-badge-text.rec{color:#00ff50}
.live-dot{width:6px;height:6px;border-radius:50%;background:#ff4d4d;box-shadow:0 0 6px rgba(255,77,77,.6)}
.live-dot.rec{background:#00ff50;box-shadow:0 0 6px rgba(0,255,80,.6)}
.cam-model{position:absolute;top:10px;right:10px;font-size:8px;color:rgba(255,255,255,.3)}
.cam-model.ir{color:rgba(0,255,80,.4)}
.cam-info{position:absolute;bottom:0;left:0;right:0;padding:14px 12px 10px;background:linear-gradient(transparent,rgba(0,0,0,.65))}
.cam-name{font-size:12px;font-weight:600;color:#fff}
.cam-name.ir{color:rgba(0,255,80,.8)}
.cam-sub{font-size:9px;color:rgba(255,255,255,.45);margin-top:2px}
.cam-sub.ir{color:rgba(0,255,80,.4)}
</style>
