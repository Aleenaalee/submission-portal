import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  template: `
    <!-- Hero Section -->
    <section class="hero">
      <div class="hero-bg-shapes">
        <div class="shape shape-1"></div>
        <div class="shape shape-2"></div>
        <div class="shape shape-3"></div>
      </div>
      <div class="container hero-content">
        <div class="hero-badge animate-fade-in">
          <svg viewBox="0 0 100 100" fill="currentColor" width="16" height="16" style="margin-right:4px;">
            <path d="M 20 20 L 60 20 C 75 20 85 28 85 40 C 85 52 75 60 60 60 L 40 60 L 40 40 L 60 40 C 65 40 70 36 70 30 C 70 24 65 20 60 20 L 40 20 L 40 70 L 20 70 L 20 20 Z" />
            <rect x="20" y="80" width="15" height="10" />
            <path d="M 45 60 L 70 60 L 95 95 L 70 95 Z" />
          </svg>
          Employee Innovation Platform
        </div>
        <h1 class="animate-slide-up">Share Your Ideas.<br>Shape Reliant's Future.</h1>
        <p class="animate-slide-up-delay">
          Capture ideas from <strong>125 branches</strong> and turn approved suggestions into rewards.
          Every employee across all departments can submit ideas.
        </p>
        <div class="cta animate-slide-up-delay-2">
          <a routerLink="/submit" class="btn hero-btn">
            <svg viewBox="0 0 100 100" fill="currentColor" width="18" height="18" style="vertical-align: text-bottom; margin-right:6px;">
              <path d="M 20 20 L 60 20 C 75 20 85 28 85 40 C 85 52 75 60 60 60 L 40 60 L 40 40 L 60 40 C 65 40 70 36 70 30 C 70 24 65 20 60 20 L 40 20 L 40 70 L 20 70 L 20 20 Z" />
              <rect x="20" y="80" width="15" height="10" />
              <path d="M 45 60 L 70 60 L 95 95 L 70 95 Z" />
            </svg>
            Submit a Suggestion
          </a>
          <a routerLink="/track" class="btn secondary hero-btn-outline">🔍 Track My Status</a>
        </div>
        <div class="hero-stats animate-scale-up">
          <div class="hstat"><span>Open</span><strong>All Departments</strong></div>
          <div class="hstat-divider"></div>
          <div class="hstat"><span>Reach</span><strong>125 Branches</strong></div>
          <div class="hstat-divider"></div>
          <div class="hstat"><span>Rewarded</span><strong>Best Ideas</strong></div>
        </div>
      </div>
    </section>

    <!-- Infographic Section -->
    <div class="impact-section animate-on-scroll">
      <div class="container container-wide">
        <div class="impact-grid">
          <div class="impact-text">
            <div class="section-chip">🌐 Our Network</div>
            <h2 class="section-title">Connecting 125 Branches</h2>
            <p class="section-sub">
              From urban centers to rural offices, we're capturing innovative ideas across our entire network, including major hubs in <strong>Kerala, Karnataka,</strong> and <strong>Hyderabad</strong>.
            </p>
          </div>
          <div class="impact-visual">
             <div class="network-wrapper">
               <div class="network-hub pulse-animation">
                 <div class="hub-icon">HQ</div>
               </div>
               
               <div class="network-node node-kerala floating">
                 <div class="node-dot"></div>
                 <div class="node-label">Kerala</div>
               </div>
               
               <div class="network-node node-karnataka floating-delay-1">
                 <div class="node-dot"></div>
                 <div class="node-label">Karnataka</div>
               </div>
               
               <div class="network-node node-hyderabad floating-delay-2">
                 <div class="node-dot"></div>
                 <div class="node-label">Hyderabad</div>
               </div>

               <svg class="network-lines" viewBox="0 0 400 300" preserveAspectRatio="none">
                 <!-- HQ to Kerala -->
                 <path class="animated-path" d="M 200 150 Q 120 180 80 220" />
                 <!-- HQ to Karnataka -->
                 <path class="animated-path" d="M 200 150 Q 200 80 200 50" />
                 <!-- HQ to Hyderabad -->
                 <path class="animated-path" d="M 200 150 Q 280 180 320 220" />
               </svg>
             </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Features Section -->
    <div class="container features-container">
      <div class="section-header">
        <div class="section-chip">✨ How It Works</div>
        <h2 class="section-title">From Idea to Impact</h2>
        <p class="section-sub">Your voice matters. Turn approved suggestions into real rewards.</p>
      </div>

      <div class="grid-3 feature-grid">
        <div class="card feature hover-lift">
          <div class="feature-icon-wrap">
            <div class="feature-icon">📝</div>
          </div>
          <h3>Easy Submission</h3>
          <p class="muted">Submit ideas with details, category and attachments. Stay anonymous if you prefer.</p>
          <a routerLink="/submit" class="feature-link">Submit now →</a>
        </div>
        <div class="card feature hover-lift">
          <div class="feature-icon-wrap">
            <div class="feature-icon">📊</div>
          </div>
          <h3>Transparent Tracking</h3>
          <p class="muted">Follow your suggestion through New, Under Review, Approved, and Implemented stages.</p>
          <a routerLink="/track" class="feature-link">Track status →</a>
        </div>
        <div class="card feature featured-card hover-lift">
          <div class="feature-icon-wrap featured-icon-wrap">
            <div class="feature-icon glow-icon">🏆</div>
          </div>
          <h3>Recognition & Rewards</h3>
          <p class="muted">Approved suggestions are turned into tangible rewards. Management reviews and recognises highly impactful ideas.</p>
          <div class="feature-link muted">Coming soon</div>
        </div>
      </div>

      <!-- Process Steps -->
      <div class="process-section">
        <div class="process-steps">
          <div class="process-step">
            <div class="step-num pulse-circle">1</div>
            <div class="step-info">
              <strong>Submit</strong>
              <span>Any of 125 branches</span>
            </div>
          </div>
          <div class="process-arrow scroll-arrow">→</div>
          <div class="process-step">
            <div class="step-num pulse-circle-delay-1">2</div>
            <div class="step-info">
              <strong>Review</strong>
              <span>Management evaluates</span>
            </div>
          </div>
          <div class="process-arrow scroll-arrow">→</div>
          <div class="process-step">
            <div class="step-num pulse-circle-delay-2">3</div>
            <div class="step-info">
              <strong>Approve</strong>
              <span>Idea gets selected</span>
            </div>
          </div>
          <div class="process-arrow scroll-arrow">→</div>
          <div class="process-step reward-step">
            <div class="step-num pulse-circle-delay-3 gold-bg">4</div>
            <div class="step-info">
              <strong>Reward</strong>
              <span class="gold-text">Earn your recognition</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    /* Hero */
    .hero {
      background: linear-gradient(135deg, #7f0000 0%, #b71c1c 45%, #c62828 75%, #e53935 100%);
      color: #fff;
      padding: 80px 0 60px;
      text-align: center;
      position: relative;
      overflow: hidden;
    }
    .hero-bg-shapes { position:absolute; inset:0; pointer-events:none; }
    .shape {
      position: absolute;
      border-radius: 50%;
      background: rgba(255,255,255,0.06);
      animation: float-slow 15s infinite ease-in-out alternate;
    }
    .shape-1 { width:400px; height:400px; top:-100px; right:-80px; }
    .shape-2 { width:250px; height:250px; bottom:-80px; left:-60px; animation-duration: 20s; animation-direction: alternate-reverse; }
    .shape-3 { width:150px; height:150px; top:30%; left:20%; background:rgba(255,255,255,0.04); animation-duration: 12s; }
    .hero-content { position: relative; z-index:1; }

    .hero-badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      background: rgba(255,255,255,0.18);
      border: 1px solid rgba(255,255,255,0.3);
      border-radius: 999px;
      padding: 6px 18px;
      font-size: 13px;
      font-weight: 600;
      margin-bottom: 24px;
      backdrop-filter: blur(4px);
    }
    .hero h1 {
      font-size: 46px;
      font-weight: 800;
      margin-bottom: 18px;
      line-height: 1.15;
      letter-spacing: -0.5px;
      text-shadow: 0 4px 12px rgba(0,0,0,0.2);
    }
    .hero p {
      max-width: 620px;
      margin: 0 auto 36px;
      font-size: 17px;
      opacity: .95;
      line-height: 1.6;
    }
    .cta { display: flex; gap: 16px; justify-content: center; flex-wrap: wrap; margin-bottom: 48px; }

    .hero-btn {
      background: #fff !important;
      color: var(--primary, #b71c1c) !important;
      font-weight: 800;
      padding: 14px 28px;
      border-radius: 8px;
      box-shadow: 0 6px 20px rgba(0,0,0,0.25);
      transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
      text-decoration: none;
    }
    .hero-btn:hover {
      background: #fff5f5 !important;
      transform: translateY(-3px) scale(1.02);
      box-shadow: 0 10px 25px rgba(0,0,0,0.3);
    }
    .hero-btn-outline {
      background: rgba(255,255,255,0.05) !important;
      border: 2px solid rgba(255,255,255,0.8) !important;
      color: #fff !important;
      box-shadow: none !important;
      padding: 14px 28px;
      border-radius: 8px;
      backdrop-filter: blur(4px);
      transition: all 0.3s ease;
      text-decoration: none;
    }
    .hero-btn-outline:hover {
      background: rgba(255,255,255,0.2) !important;
      border-color: #fff !important;
      transform: translateY(-3px);
    }

    .hero-stats {
      display: inline-flex;
      align-items: center;
      gap: 28px;
      background: rgba(255,255,255,0.12);
      border: 1px solid rgba(255,255,255,0.25);
      border-radius: 16px;
      padding: 16px 36px;
      backdrop-filter: blur(10px);
      box-shadow: 0 8px 32px rgba(0,0,0,0.1);
    }
    .hstat { text-align: center; }
    .hstat span { display:block; font-size:11px; opacity:.85; font-weight:600; letter-spacing:0.05em; text-transform:uppercase; margin-bottom:4px; }
    .hstat strong { display:block; font-size:16px; font-weight:700; color:#fff; }
    .hstat-divider { width:1px; height:36px; background:rgba(255,255,255,0.3); }

    /* Impact / Network Section */
    .impact-section {
      padding: 80px 0;
      background: #fafafa;
      border-bottom: 1px solid var(--border, #eee);
    }
    .container-wide { max-width: 1000px; margin: 0 auto; padding: 0 20px; }
    .impact-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 60px;
      align-items: center;
    }
    .impact-text h2 {
      font-size: 32px;
      font-weight: 800;
      color: #1a1a1a;
      margin-bottom: 16px;
      letter-spacing: -0.5px;
    }
    .impact-text p {
      font-size: 16px;
      line-height: 1.7;
      color: #555;
    }
    .impact-text strong { color: var(--primary, #b71c1c); }
    
    .impact-visual {
      position: relative;
      height: 300px;
      border-radius: 20px;
      background: #fff;
      box-shadow: 0 10px 40px rgba(0,0,0,0.06);
      border: 1px solid #eee;
      overflow: hidden;
    }
    .network-wrapper {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .network-lines {
      position: absolute;
      top: 0; left: 0; width: 100%; height: 100%;
      z-index: 1;
      pointer-events: none;
    }
    .animated-path {
      fill: none;
      stroke: var(--primary-light, #ff8a80);
      stroke-width: 2;
      stroke-dasharray: 8 8;
      animation: dash-move 20s linear infinite;
      opacity: 0.6;
    }
    @keyframes dash-move {
      from { stroke-dashoffset: 1000; }
      to { stroke-dashoffset: 0; }
    }
    
    .network-hub, .network-node {
      position: absolute;
      z-index: 2;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 6px;
    }
    .network-hub {
      top: 50%; left: 50%;
      transform: translate(-50%, -50%);
    }
    .hub-icon {
      width: 56px; height: 56px;
      background: linear-gradient(135deg, var(--primary, #b71c1c), var(--primary-dark, #7f0000));
      border-radius: 50%;
      color: #fff;
      display: flex; align-items: center; justify-content: center;
      font-weight: 800;
      font-size: 18px;
      box-shadow: 0 0 0 6px rgba(183,28,28,0.15);
    }
    .pulse-animation {
      animation: hub-pulse 2.5s infinite cubic-bezier(0.455, 0.03, 0.515, 0.955);
    }
    @keyframes hub-pulse {
      0% { box-shadow: 0 0 0 0 rgba(183,28,28,0.4); }
      70% { box-shadow: 0 0 0 15px rgba(183,28,28,0); }
      100% { box-shadow: 0 0 0 0 rgba(183,28,28,0); }
    }
    
    .node-kerala { bottom: 20%; left: 15%; }
    .node-karnataka { top: 12%; left: 45%; }
    .node-hyderabad { bottom: 20%; right: 15%; }
    
    .node-dot {
      width: 16px; height: 16px;
      background: var(--primary, #b71c1c);
      border-radius: 50%;
      border: 3px solid #fff;
      box-shadow: 0 2px 6px rgba(0,0,0,0.2);
    }
    .node-label {
      background: #fff;
      padding: 4px 10px;
      border-radius: 12px;
      font-size: 11px;
      font-weight: 700;
      color: #333;
      box-shadow: 0 2px 8px rgba(0,0,0,0.08);
      border: 1px solid #eee;
    }
    .floating { animation: float-node 3s ease-in-out infinite alternate; }
    .floating-delay-1 { animation: float-node 3s ease-in-out 1s infinite alternate; }
    .floating-delay-2 { animation: float-node 3s ease-in-out 2s infinite alternate; }
    @keyframes float-node {
      0% { transform: translateY(0); }
      100% { transform: translateY(-8px); }
    }

    /* Section defaults */
    .features-container { padding-top: 60px; padding-bottom: 60px; }
    .section-header { text-align:center; margin: 0 0 40px; }
    .section-chip {
      display: inline-block;
      padding: 6px 14px;
      background: var(--primary-bg, #ffebee);
      color: var(--primary-dark, #7f0000);
      border-radius: 20px;
      font-size: 12px;
      font-weight: 700;
      margin-bottom: 12px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .section-title { font-size:28px; font-weight:800; margin:0 0 12px; letter-spacing:-0.3px; color:#111; }
    .section-sub { color:var(--muted, #6c757d); font-size:16px; margin:0; max-width: 500px; margin: 0 auto; }

    /* Features */
    .feature-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; margin-bottom: 48px; }
    .feature {
      text-align: center;
      padding: 32px 24px;
      background: #fff;
      border-radius: 16px;
      border: 1px solid #eaeaea;
      transition: all 0.3s ease;
    }
    .hover-lift:hover {
      transform: translateY(-8px);
      box-shadow: 0 15px 35px rgba(0,0,0,0.08);
      border-color: #f5c6c6;
    }
    .feature-icon-wrap {
      width: 70px; height: 70px;
      border-radius: 20px;
      background: var(--primary-bg, #ffebee);
      border: 1.5px solid #f5c6c6;
      display: flex; align-items:center; justify-content:center;
      margin: 0 auto 20px;
      transition: transform 0.3s;
    }
    .hover-lift:hover .feature-icon-wrap { transform: scale(1.1) rotate(5deg); }
    
    .featured-icon-wrap {
      background: linear-gradient(135deg, var(--primary, #b71c1c), var(--primary-dark, #7f0000));
      border-color: var(--primary-dark, #7f0000);
    }
    .feature-icon { font-size: 32px; }
    .glow-icon { filter: drop-shadow(0 0 8px rgba(255,255,255,0.6)); }
    .feature h3 { font-size: 18px; font-weight: 800; margin-bottom: 10px; color: #222; }
    .feature p { font-size: 14.5px; line-height: 1.6; margin-bottom: 16px; color: #666; }
    .feature-link { font-size: 14px; font-weight: 700; color: var(--primary, #b71c1c); text-decoration: none; }
    .feature-link.muted { color: #aaa; pointer-events: none; }
    .featured-card { 
      border: 2px solid var(--primary-light, #ff8a80); 
      position: relative;
      overflow: hidden;
    }
    .featured-card::before {
      content: ''; position:absolute; top:0; left:0; right:0; height:4px;
      background: linear-gradient(90deg, var(--primary, #b71c1c), #ff8a80);
    }

    /* Process */
    .process-section {
      background: #fff;
      border: 1px solid #eaeaea;
      border-radius: 20px;
      padding: 36px 40px;
      box-shadow: 0 8px 24px rgba(0,0,0,0.04);
    }
    .process-steps {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 16px;
    }
    .process-step {
      display: flex;
      align-items: center;
      gap: 16px;
      flex: 1;
    }
    .step-num {
      width: 44px; height: 44px;
      border-radius: 50%;
      background: #f8f9fa;
      border: 2px solid #ddd;
      color: #666;
      font-weight: 800;
      font-size: 18px;
      display: flex; align-items:center; justify-content:center;
      flex-shrink: 0;
      transition: all 0.3s;
    }
    .pulse-circle { animation: small-pulse 2s infinite; border-color: var(--primary-light, #ff8a80); background: var(--primary-bg, #ffebee); color: var(--primary, #b71c1c); }
    .pulse-circle-delay-1 { animation: small-pulse 2s infinite 0.5s; border-color: var(--primary-light, #ff8a80); background: var(--primary-bg, #ffebee); color: var(--primary, #b71c1c); }
    .pulse-circle-delay-2 { animation: small-pulse 2s infinite 1s; border-color: var(--primary-light, #ff8a80); background: var(--primary-bg, #ffebee); color: var(--primary, #b71c1c); }
    .pulse-circle-delay-3 { animation: small-pulse 2s infinite 1.5s; }
    
    @keyframes small-pulse {
      0% { box-shadow: 0 0 0 0 rgba(183,28,28,0.2); }
      70% { box-shadow: 0 0 0 10px rgba(183,28,28,0); }
      100% { box-shadow: 0 0 0 0 rgba(183,28,28,0); }
    }
    
    .gold-bg {
      background: linear-gradient(135deg, #ffd700, #ffb300) !important;
      border-color: #ffca28 !important;
      color: #7b5e00 !important;
      box-shadow: 0 4px 12px rgba(255, 193, 7, 0.4);
    }
    
    .step-info strong { display:block; font-size:16px; font-weight:800; color:#333; margin-bottom:2px; }
    .step-info span { display:block; font-size:13px; color:#777; }
    .gold-text { color: #d49500 !important; font-weight: 600; }
    
    .process-arrow { font-size:24px; color:#ccc; font-weight:300; }
    .scroll-arrow { animation: shift-right 1.5s infinite; }
    @keyframes shift-right {
      0% { transform: translateX(-3px); opacity:0.5; }
      50% { transform: translateX(3px); opacity:1; }
      100% { transform: translateX(-3px); opacity:0.5; }
    }

    /* General Animations */
    .animate-fade-in { animation: fadeIn 0.8s ease-out both; }
    .animate-slide-up { animation: slideUp 0.8s ease-out both; }
    .animate-slide-up-delay { animation: slideUp 0.8s ease-out 0.15s both; }
    .animate-slide-up-delay-2 { animation: slideUp 0.8s ease-out 0.3s both; }
    .animate-scale-up { animation: scaleUp 0.8s ease-out 0.45s both; }

    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    @keyframes slideUp {
      from { opacity: 0; transform: translateY(20px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @keyframes scaleUp {
      from { opacity: 0; transform: scale(0.95); }
      to { opacity: 1; transform: scale(1); }
    }
    @keyframes float-slow {
      0% { transform: translateY(0) rotate(0); }
      100% { transform: translateY(-20px) rotate(10deg); }
    }

    /* Responsive adjustments */
    @media(max-width:900px) {
      .impact-grid { grid-template-columns: 1fr; gap: 40px; }
      .process-steps { flex-direction:column; align-items: flex-start; }
      .process-arrow { transform: rotate(90deg); margin: 8px 0 8px 10px; }
      .scroll-arrow { animation: shift-down 1.5s infinite; }
      @keyframes shift-down {
        0% { transform: rotate(90deg) translateY(-3px); }
        50% { transform: rotate(90deg) translateY(3px); }
        100% { transform: rotate(90deg) translateY(-3px); }
      }
    }
    @media(max-width:760px) {
      .hero { padding: 60px 0 40px; }
      .hero h1 { font-size:32px; }
      .hero p { font-size: 15px; }
      .hero-stats { flex-wrap:wrap; gap:16px; padding: 16px; justify-content: center; }
      .feature-grid { grid-template-columns: 1fr; }
    }
  `]
})
export class HomeComponent {}
