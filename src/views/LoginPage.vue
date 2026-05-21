<template>
  <div class="page">
    <Navbar />

    <!-- Hero -->
    <section class="hero">
      <div class="hero-overlay"></div>
      <div class="hero-content">
        <div class="hero-badge">MSU Scholarship Center</div>
        <h1 class="hero-title">Invest in Your Future<br/>Through Education</h1>
        <p class="hero-desc">
          Mindanao State University offers a wide range of scholarship programs. Apply online, 
          track your application, and receive timely updates — all in one place.
        </p>
        <div class="hero-actions">
          <router-link to="/register" class="btn-primary">Apply for Scholarship</router-link>
          <router-link to="/login" class="btn-outline">Student Login</router-link>
        </div>
      </div>
    </section>

    <!-- How It Works — Step-by-step -->
    <section class="section how-it-works">
      <div class="container">
        <div class="section-header">
          <span class="section-tag">Application Process</span>
          <h2>How to Apply for a Scholarship</h2>
          <p>Follow these steps to complete your scholarship application at MSU Scholarship Center.</p>
        </div>

        <div class="steps-track">
          <div
            v-for="(step, i) in steps"
            :key="i"
            class="step-card"
            :class="{ 'step-active': activeStep === i }"
            @mouseenter="activeStep = i"
          >
            <div class="step-number">
              <span>{{ String(i + 1).padStart(2, '0') }}</span>
            </div>
            <div class="step-icon">{{ step.icon }}</div>
            <h3 class="step-title">{{ step.title }}</h3>
            <p class="step-desc">{{ step.desc }}</p>
            <div class="step-status" :class="step.statusClass">{{ step.status }}</div>
            <div v-if="i < steps.length - 1" class="step-connector">
              <div class="connector-line"></div>
              <div class="connector-arrow">→</div>
            </div>
          </div>
        </div>

        <div class="step-detail">
          <div class="detail-box">
            <h3>{{ steps[activeStep].title }}</h3>
            <p>{{ steps[activeStep].detail }}</p>
            <ul>
              <li v-for="point in steps[activeStep].points" :key="point">{{ point }}</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- Features -->
    <section class="section features-section">
      <div class="container">
        <div class="section-header">
          <span class="section-tag">System Features</span>
          <h2>Everything You Need, In One Portal</h2>
        </div>
        <div class="features-grid">
          <div class="feature-card" v-for="f in features" :key="f.title">
            <div class="feature-icon">{{ f.icon }}</div>
            <h3>{{ f.title }}</h3>
            <p>{{ f.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="footer">
      <div class="container">
        <div class="footer-inner">
          <div>
            <div class="footer-brand">
              <div class="footer-seal">MSU</div>
              <span>MSU Scholarship Center</span>
            </div>
            <p class="footer-address">Mindanao State University – Main Campus<br/>Marawi City, Lanao del Sur</p>
          </div>
          <div class="footer-links">
            <router-link to="/login">Student Login</router-link>
            <router-link to="/register">Register</router-link>
          </div>
        </div>
        <div class="footer-copy">© 2025 Mindanao State University – Scholarship Center. All rights reserved.</div>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import Navbar from './components/Navbar.vue'

const activeStep = ref(0)

const steps = [
  {
    icon: '📋',
    title: 'Step 1: Fill Out the Form',
    desc: 'Complete the online scholarship application form with your personal and academic details.',
    status: 'Required',
    statusClass: 'status-required',
    detail: 'Log in to the portal and navigate to the scholarship you wish to apply for. Fill in all required fields including your GPA, family income, course, and year level.',
    points: [
      'Provide accurate personal and academic information',
      'Select the scholarship program you are eligible for',
      'Double-check all entries before submitting',
    ]
  },
  {
    icon: '📎',
    title: 'Step 2: Submit Requirements',
    desc: 'Upload all required supporting documents directly through the portal.',
    status: 'Required',
    statusClass: 'status-required',
    detail: 'After submitting the online form, upload the required documents. The system will automatically validate your submissions. If any documents are missing or invalid, you will be notified via email.',
    points: [
      'Certificate of Registration (COR)',
      'Certificate of Grades or Transcript of Records',
      'Income Tax Return or Certificate of Indigency',
      'Valid government-issued ID',
    ]
  },
  {
    icon: '🔍',
    title: 'Step 3: Initial Screening',
    desc: 'The Scholarship Coordinator reviews your application and documents.',
    status: 'Admin Review',
    statusClass: 'status-review',
    detail: 'Once your documents are validated, a Scholarship Coordinator will conduct an initial screening of your application. You will be notified of the screening result via email.',
    points: [
      'The coordinator checks eligibility criteria',
      'Application status is updated to "Under Review"',
      'You will be notified if your application is rejected at this stage',
    ]
  },
  {
    icon: '🗓️',
    title: 'Step 4: Interview Schedule',
    desc: 'For scholarships that require it, an interview schedule will be set by the admin.',
    status: 'If Required',
    statusClass: 'status-optional',
    detail: 'If your initial application passes and the scholarship requires an interview, the Scholarship Administrator will set a schedule. You will receive the date, time, and venue through your dashboard and via email.',
    points: [
      'Interview schedule is visible on your student dashboard',
      'Prepare required documents to bring on interview day',
      'Only applicable for scholarships that require interviews',
    ]
  },
  {
    icon: '✅',
    title: 'Step 5: Final Decision',
    desc: 'Receive your final approval or rejection notification through email.',
    status: 'Final',
    statusClass: 'status-final',
    detail: 'The Scholarship Administrator reviews the complete application and interview results to make a final decision. Your application status will be updated and you will be notified immediately by email.',
    points: [
      '"Approved" — You will be officially enrolled as a scholar',
      '"Rejected" — A notification with remarks will be sent',
      'All decisions are recorded in the system for transparency',
    ]
  },
]

const features = [
  { icon: '🔔', title: 'Automatic Notifications', desc: 'Get notified via email when you are eligible for a scholarship or when your status changes.' },
  { icon: '📊', title: 'Real-Time Tracking', desc: 'Monitor your application status in real time through your student dashboard.' },
  { icon: '🔒', title: 'Secure & Private', desc: 'Your data is protected in compliance with the Data Privacy Act of 2012 (RA 10173).' },
  { icon: '📁', title: 'Document Upload', desc: 'Submit all required documents digitally — no more long queues at the office.' },
  { icon: '🗂️', title: 'Admin Management', desc: 'Scholarship coordinators can review, approve, and generate reports all from one dashboard.' },
  { icon: '📅', title: 'Interview Scheduling', desc: 'Interview dates and venues are managed and communicated through the system.' },
]
</script>

<style scoped>
.page { min-height: 100vh; }

/* Hero */
.hero {
  background: linear-gradient(135deg, var(--msu-green) 0%, var(--msu-green-mid) 60%, #1a3a1a 100%);
  min-height: 520px;
  display: flex;
  align-items: center;
  position: relative;
  overflow: hidden;
}

.hero::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image: radial-gradient(circle at 80% 50%, rgba(249,168,37,0.12) 0%, transparent 60%);
}

.hero-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 80px 24px;
  position: relative;
  z-index: 1;
}

.hero-badge {
  display: inline-block;
  background: rgba(249,168,37,0.18);
  border: 1px solid rgba(249,168,37,0.5);
  color: var(--msu-gold);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  padding: 6px 14px;
  border-radius: 20px;
  margin-bottom: 20px;
}

.hero-title {
  font-size: clamp(32px, 5vw, 52px);
  color: #fff;
  line-height: 1.15;
  margin-bottom: 20px;
  max-width: 600px;
}

.hero-desc {
  font-size: 17px;
  color: rgba(255,255,255,0.78);
  max-width: 520px;
  line-height: 1.7;
  margin-bottom: 36px;
}

.hero-actions { display: flex; gap: 14px; flex-wrap: wrap; }

.btn-primary {
  background: var(--msu-gold);
  color: var(--msu-green);
  font-weight: 700;
  font-size: 15px;
  padding: 13px 28px;
  border-radius: 8px;
  text-decoration: none;
  transition: background 0.2s, transform 0.15s;
  display: inline-block;
}

.btn-primary:hover { background: var(--msu-gold-light); transform: translateY(-1px); }

.btn-outline {
  background: transparent;
  color: #fff;
  font-weight: 600;
  font-size: 15px;
  padding: 13px 28px;
  border-radius: 8px;
  border: 2px solid rgba(255,255,255,0.4);
  text-decoration: none;
  transition: border-color 0.2s, background 0.2s;
  display: inline-block;
}

.btn-outline:hover { border-color: #fff; background: rgba(255,255,255,0.08); }

/* Sections */
.section { padding: 80px 0; }
.container { max-width: 1200px; margin: 0 auto; padding: 0 24px; }

.section-header { text-align: center; margin-bottom: 56px; }

.section-tag {
  display: inline-block;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  color: var(--msu-green-mid);
  background: rgba(46,125,50,0.08);
  padding: 5px 14px;
  border-radius: 20px;
  margin-bottom: 14px;
}

.section-header h2 {
  font-size: clamp(24px, 3.5vw, 36px);
  color: var(--msu-green);
  margin-bottom: 12px;
}

.section-header p {
  font-size: 16px;
  color: var(--msu-gray-dark);
  max-width: 480px;
  margin: 0 auto;
}

/* Steps */
.how-it-works { background: #fff; }

.steps-track {
  display: flex;
  gap: 0;
  justify-content: center;
  flex-wrap: wrap;
  position: relative;
  margin-bottom: 40px;
}

.step-card {
  background: var(--msu-gray);
  border: 2px solid transparent;
  border-radius: 14px;
  padding: 28px 20px 24px;
  text-align: center;
  flex: 1;
  min-width: 160px;
  max-width: 200px;
  cursor: pointer;
  transition: border-color 0.2s, box-shadow 0.2s, transform 0.2s;
  position: relative;
}

.step-card.step-active {
  border-color: var(--msu-green-mid);
  background: #fff;
  box-shadow: var(--shadow-md);
  transform: translateY(-4px);
}

.step-number {
  position: absolute;
  top: -14px;
  left: 50%;
  transform: translateX(-50%);
  background: var(--msu-green);
  color: #fff;
  font-size: 11px;
  font-weight: 700;
  padding: 4px 10px;
  border-radius: 12px;
  letter-spacing: 0.5px;
}

.step-active .step-number { background: var(--msu-gold); color: var(--msu-green); }

.step-icon { font-size: 32px; margin: 8px 0 10px; }

.step-title {
  font-family: 'Source Sans 3', sans-serif;
  font-size: 13px;
  font-weight: 700;
  color: var(--msu-green);
  margin-bottom: 8px;
  line-height: 1.3;
}

.step-desc {
  font-size: 12px;
  color: var(--msu-gray-dark);
  line-height: 1.5;
  margin-bottom: 12px;
}

.step-status {
  font-size: 11px;
  font-weight: 600;
  padding: 3px 10px;
  border-radius: 10px;
  display: inline-block;
}

.status-required { background: rgba(46,125,50,0.1); color: var(--msu-green-mid); }
.status-review { background: rgba(249,168,37,0.15); color: #E65100; }
.status-optional { background: rgba(33,150,243,0.1); color: #1565C0; }
.status-final { background: rgba(76,175,80,0.15); color: #2E7D32; }

.step-connector {
  position: absolute;
  right: -18px;
  top: 50%;
  transform: translateY(-50%);
  z-index: 2;
  display: flex;
  align-items: center;
  flex-direction: column;
  gap: 2px;
  font-size: 16px;
  color: var(--msu-green-light);
}

.connector-line { display: none; }

.step-detail { max-width: 680px; margin: 0 auto; }

.detail-box {
  background: var(--msu-green);
  color: #fff;
  border-radius: 14px;
  padding: 32px 36px;
  box-shadow: var(--shadow-lg);
  transition: all 0.3s;
}

.detail-box h3 {
  font-size: 20px;
  margin-bottom: 10px;
  color: var(--msu-gold);
}

.detail-box p {
  font-size: 15px;
  line-height: 1.7;
  color: rgba(255,255,255,0.85);
  margin-bottom: 16px;
}

.detail-box ul {
  list-style: none;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.detail-box ul li {
  font-size: 14px;
  color: rgba(255,255,255,0.8);
  padding-left: 20px;
  position: relative;
}

.detail-box ul li::before {
  content: '✓';
  position: absolute;
  left: 0;
  color: var(--msu-gold);
  font-weight: 700;
}

/* Features */
.features-section { background: var(--msu-gray); }

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 24px;
}

.feature-card {
  background: #fff;
  border-radius: 12px;
  padding: 28px 24px;
  box-shadow: var(--shadow-sm);
  transition: box-shadow 0.2s, transform 0.2s;
}

.feature-card:hover {
  box-shadow: var(--shadow-md);
  transform: translateY(-2px);
}

.feature-icon { font-size: 28px; margin-bottom: 14px; }

.feature-card h3 {
  font-family: 'Source Sans 3', sans-serif;
  font-size: 16px;
  font-weight: 700;
  color: var(--msu-green);
  margin-bottom: 8px;
}

.feature-card p { font-size: 14px; color: var(--msu-gray-dark); line-height: 1.6; }

/* Footer */
.footer {
  background: var(--msu-green);
  color: rgba(255,255,255,0.75);
  padding: 40px 0 24px;
}

.footer-inner {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 28px;
  flex-wrap: wrap;
  gap: 24px;
}

.footer-brand {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
}

.footer-seal {
  width: 36px;
  height: 36px;
  background: var(--msu-gold);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: 'Playfair Display', serif;
  font-weight: 700;
  font-size: 11px;
  color: var(--msu-green);
}

.footer-brand span {
  font-family: 'Playfair Display', serif;
  font-size: 15px;
  color: #fff;
}

.footer-address { font-size: 13px; line-height: 1.7; }

.footer-links {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.footer-links a {
  color: rgba(255,255,255,0.7);
  text-decoration: none;
  font-size: 14px;
  transition: color 0.2s;
}

.footer-links a:hover { color: var(--msu-gold); }

.footer-copy {
  font-size: 12px;
  color: rgba(255,255,255,0.45);
  border-top: 1px solid rgba(255,255,255,0.1);
  padding-top: 20px;
  text-align: center;
}
</style>