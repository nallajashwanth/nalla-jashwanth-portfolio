import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { BackgroundCanvas } from './components/BackgroundCanvas';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Education } from './components/Education';
import { Certifications } from './components/Certifications';
import { Resume } from './components/Resume';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { PERSONAL_INFO, CERTIFICATIONS_DATA } from './data/portfolioData';

export const App: React.FC = () => {
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleDownloadResume = () => {
    // 1. Trigger Confetti Effect
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#3b82f6', '#8b5cf6', '#06b6d4', '#10b981'],
    });

    // 2. Build structured text file content representing formatted ATS resume
    const resumeText = `====================================================================
                        NALLA JASHWANTH
====================================================================
Email: ${PERSONAL_INFO.email}
Location: ${PERSONAL_INFO.location}
GitHub: ${PERSONAL_INFO.github}
LinkedIn: ${PERSONAL_INFO.linkedin}
Availability: ${PERSONAL_INFO.availability}

--------------------------------================--------------------
CAREER OBJECTIVE & SUMMARY
--------------------------------================================----
${PERSONAL_INFO.bio}

Target Roles: 1. Data Analyst | 2. Data Scientist | 3. Web Developer

--------------------------------================================----
TECHNICAL SKILLS & COMPETENCIES
--------------------------------================================----
• Data Analytics: SQL, Database Management Systems (DBMS), Pandas, NumPy, Data Wrangling, Data Visualization (Matplotlib, Seaborn), PowerBI / Tableau.
• Data Science & AI: Python, Scikit-Learn, Support Vector Machines (SVM), PyTorch, TensorFlow, Deep Learning, Natural Language Processing (NLP), Generative AI.
• Web Development: JavaScript, React, HTML5, CSS3, Flexbox & Grid, Glassmorphic UI Design, REST API Integration.
• Core CS & Programming: Python, Java, Data Structures & Algorithms, Object-Oriented Programming (OOP).

--------------------------------================================----
MAJOR PROJECTS
--------------------------------================================----
1. FLIPKART AI DASHBOARD (AI & Data Science)
   - Intelligent e-commerce sentiment analysis & demand forecasting platform analyzing thousands of customer reviews.
   - Tech: Python, NLP (NLTK/Transformers), Scikit-Learn, Pandas, NumPy, Plotly, React.
   - Metrics: 91% Classification Accuracy on 10k+ scraped product reviews.

2. VEHICLE TYPE CLASSIFICATION USING SVM (AI & Data Science)
   - Computer vision classification model using Support Vector Machines (SVM) & feature extraction for intelligent transport systems.
   - Tech: Python, Scikit-Learn (SVM Classifier), Matplotlib, NumPy, Pandas.
   - Metrics: 94.2% Test Accuracy across 4 distinct vehicle classes.

3. HYDERABAD METRO NAVIGATION SOLUTION (Web Development)
   - Interactive transit planning & route optimization platform for Hyderabad metro lines.
   - Tech: JavaScript, React, HTML5, CSS3, REST APIs.
   - Highlights: 57+ Stations mapped, instant route computations & smart fare estimator.

--------------------------------================================----
EDUCATION
--------------------------------================================----
• Bachelor of Technology (B.Tech) in Computer Science & Engineering (AI & ML)
  - Timeline: 2023 - 2027 (Pursuing) | Grade: CGPA 8.5+ / 10.0
  - Key Coursework: Data Structures & Algorithms, Machine Learning, Deep Learning, DBMS, Web Application Development, Probability & Statistics.

• Higher Secondary Education (Intermediate - MPC)
  - Institution: Sri Chaitanya Junior College, DD Colony, Hyderabad
  - Timeline: 2021 - 2023 | Grade: Percentage: 95%+ Distinction

--------------------------------================================----
CERTIFICATIONS
--------------------------------================================----
${CERTIFICATIONS_DATA.map(c => `• ${c.title} — ${c.issuer} (${c.issueDate})`).join('\n')}

====================================================================
               End of Resume — Nalla Jashwanth
====================================================================`;

    // 3. Create blob and download trigger
    const blob = new Blob([resumeText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Nalla_Jashwanth_Resume.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    // 4. Show Toast Notification
    setToastMessage('Resume downloaded successfully!');
    setTimeout(() => setToastMessage(null), 4000);
  };

  return (
    <div className="relative min-h-screen bg-[#0b0f17] text-slate-100 font-sans selection:bg-blue-500/30 selection:text-blue-200">
      {/* Ambient background particles & grids */}
      <BackgroundCanvas />

      {/* Fixed Navbar */}
      <Navbar onDownloadResume={handleDownloadResume} />

      {/* Main Content Sections */}
      <main className="relative z-10">
        <Hero onDownloadResume={handleDownloadResume} />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Certifications />
        <Resume onDownloadResume={handleDownloadResume} />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 px-5 py-3 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold text-sm shadow-2xl flex items-center space-x-2 animate-bounce">
          <span>✨</span>
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
};

export default App;
