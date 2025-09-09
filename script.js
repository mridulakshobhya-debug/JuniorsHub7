// Intersection Observer: reveal on scroll
const observer = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in-view'); observer.unobserve(e.target);} });
}, {threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

// Simple parallax on mouse move for hero cards
const heroCards = document.querySelectorAll('.tilt, .pop');
document.addEventListener('mousemove', (e)=>{
  const { innerWidth:w, innerHeight:h } = window;
  const rx = ((e.clientY - h/2) / h) * 6;
  const ry = ((e.clientX - w/2) / w) * -6;
  heroCards.forEach(card=>{ card.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg)`; });
});
document.addEventListener('mouseleave', ()=>{
  heroCards.forEach(card=>{ card.style.transform = ''; });
});

// Current year
document.getElementById('year').textContent = new Date().getFullYear();

// Business Idea Generator
const ideaButton = document.getElementById('generateIdeaBtn');
const ideaResult = document.getElementById('ideaResult');
if(ideaButton && ideaResult){
  const ideas = [
    'Launch a mini plant growing kit business 🌱',
    'Custom sticker packs for school houses 🎨',
    'After-school snack box with upsell desserts 🧁',
    'Peer tutoring for math or coding 🧩',
    'Neighborhood pet walking and care 🐶',
    'Birthday party craft kits with delivery 🎁',
    'Recycled paper notebooks with custom covers 📓',
    'Digital thank-you card designs for festivals ✨',
    'Home-made candles with safe fragrances 🕯️',
    'School event photo booth props pack 📸'
  ];
  ideaButton.addEventListener('click', ()=>{
    const pick = ideas[Math.floor(Math.random()*ideas.length)];
    ideaResult.textContent = pick;
  });
}

// Theme toggle logic
(function() {
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');
  const THEME_KEY = 'juniorshub_theme';

  function setTheme(mode) {
    if (mode === 'day') {
      document.body.classList.remove('night');
      document.body.classList.add('day');
      if(themeIcon) themeIcon.textContent = '🌙';
    } else {
      document.body.classList.remove('day');
      document.body.classList.add('night');
      if(themeIcon) themeIcon.textContent = '☀️';
    }
    localStorage.setItem(THEME_KEY, mode);
  }

  function getTheme() {
    return localStorage.getItem(THEME_KEY) || 'night';
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', function() {
      const current = getTheme();
      setTheme(current === 'night' ? 'day' : 'night');
    });
  }

  // On load, set theme
  setTheme(getTheme());
})();

// Module data with detailed content
const moduleData = {
  'market-research': {
    title: 'Market Research Essentials',
    content: [
      {
        type: 'text',
        content: 'Learn how to research your market effectively to make informed business decisions.'
      },
      {
        type: 'section',
        title: 'Understanding Your Market',
        content: '• Target audience analysis\n• Competitor research\n• Market trends\n• Customer needs assessment'
      },
      {
        type: 'section',
        title: 'Research Methods',
        content: '• Surveys and questionnaires\n• Customer interviews\n• Online research\n• Data analysis'
      }
    ],
    questions: [
      {
        question: 'Why is market research important?',
        options: ['To copy competitors', 'To understand customer needs', 'To spend money', 'To waste time'],
        correct: 1,
        explanation: 'Market research helps you understand your customers\' needs and make better business decisions.'
      }
    ]
  },
  'business-planning': {
    title: 'Business Planning',
    content: [
      {
        type: 'text',
        content: 'Create a solid plan for your business success.'
      },
      {
        type: 'section',
        title: 'Business Plan Basics',
        content: '• Executive summary\n• Market analysis\n• Financial projections\n• Marketing strategy'
      },
      {
        type: 'section',
        title: 'Goal Setting',
        content: '• Short-term goals\n• Long-term vision\n• Milestones\n• Success metrics'
      }
    ],
    questions: [
      {
        question: 'What makes a good business plan?',
        options: ['Length', 'Clear goals and strategy', 'Fancy design', 'Complex language'],
        correct: 1,
        explanation: 'A good business plan needs clear goals and a well-thought-out strategy.'
      }
    ]
  },
  'marketing-basics': {
    title: 'Marketing Fundamentals',
    content: [
      {
        type: 'text',
        content: 'Learn how to promote your business effectively.'
      },
      {
        type: 'section',
        title: 'Marketing Channels',
        content: '• Social media\n• Email marketing\n• Word of mouth\n• Local advertising'
      },
      {
        type: 'section',
        title: 'Content Creation',
        content: '• Brand storytelling\n• Social media posts\n• Blog writing\n• Visual content'
      }
    ],
    questions: [
      {
        question: 'What is most important in marketing?',
        options: ['Spending money', 'Understanding your audience', 'Using every platform', 'Copying others'],
        correct: 1,
        explanation: 'Understanding your audience helps you create effective marketing strategies.'
      }
    ]
  },
  'customer-service': {
    title: 'Customer Service Excellence',
    content: [
      {
        type: 'text',
        content: 'Learn how to provide outstanding customer service that builds loyalty.'
      },
      {
        type: 'section',
        title: 'Customer Service Basics',
        content: '• Understanding customer needs\n• Communication skills\n• Problem-solving\n• Building relationships'
      },
      {
        type: 'section',
        title: 'Handling Feedback',
        content: '• Collecting feedback\n• Responding to reviews\n• Making improvements\n• Following up'
      }
    ],
    questions: [
      {
        question: 'What is key to good customer service?',
        options: ['Being right', 'Active listening', 'Ignoring complaints', 'Quick responses'],
        correct: 1,
        explanation: 'Active listening helps you understand and address customer needs effectively.'
      }
    ]
  },
  'financial-management': {
    title: 'Financial Management',
    content: [
      {
        type: 'text',
        content: 'Master the basics of managing your business finances.'
      },
      {
        type: 'section',
        title: 'Financial Basics',
        content: '• Income tracking\n• Expense management\n• Budgeting\n• Saving strategies'
      },
      {
        type: 'section',
        title: 'Growth Planning',
        content: '• Investment decisions\n• Expansion planning\n• Risk management\n• Financial goals'
      }
    ],
    questions: [
      {
        question: 'What is most important for financial health?',
        options: ['Spending all profit', 'Regular tracking and planning', 'Avoiding expenses', 'Taking risks'],
        correct: 1,
        explanation: 'Regular tracking and planning helps maintain financial health and growth.'
      }
    ]
  },
  'digital-presence': {
    title: 'Building Digital Presence',
    content: [
      {
        type: 'text',
        content: 'Create and maintain a strong online presence for your business.'
      },
      {
        type: 'section',
        title: 'Online Platforms',
        content: '• Website essentials\n• Social media presence\n• Online directories\n• Digital branding'
      },
      {
        type: 'section',
        title: 'Content Strategy',
        content: '• Content planning\n• Engagement tactics\n• Analytics tracking\n• Platform optimization'
      }
    ],
    questions: [
      {
        question: 'What makes a strong digital presence?',
        options: ['Many accounts', 'Consistent quality content', 'Random posting', 'Automation only'],
        correct: 1,
        explanation: 'Consistent, high-quality content builds a strong and engaging digital presence.'
      }
    ]
  },
  'profit': {
    title: 'Profit ≠ Pocket Money',
    content: [
      {
        type: 'text',
        content: 'Understanding profit is crucial for any business. Profit is the money left after subtracting all costs from your revenue.'
      },
      {
        type: 'section',
        title: 'What is Profit?',
        content: 'Profit = Revenue - Costs. This is the basic formula that every entrepreneur needs to know.'
      },
      {
        type: 'section',
        title: 'Types of Costs',
        content: 'There are two main types of costs:\n1. Fixed Costs: Costs that stay the same (rent, subscriptions)\n2. Variable Costs: Costs that change with production (materials, shipping)'
      }
    ]
  },
  'costs': {
    title: 'Understanding Business Costs',
    content: [
      {
        type: 'text',
        content: 'Every business has costs. Understanding and managing them is key to success.'
      },
      {
        type: 'section',
        title: 'Fixed Costs',
        content: 'These are costs that remain constant:\n- Rent\n- Insurance\n- Subscriptions\n- Equipment'
      },
      {
        type: 'section',
        title: 'Variable Costs',
        content: 'These costs change with your business activity:\n- Materials\n- Shipping\n- Labor\n- Utilities'
      }
    ]
  },
  'pricing': {
    title: 'Smart Pricing Strategies',
    content: [
      {
        type: 'text',
        content: 'Setting the right price is crucial for your business success.'
      },
      {
        type: 'section',
        title: 'Cost-Plus Pricing',
        content: 'Add your desired profit margin to your total costs.'
      },
      {
        type: 'section',
        title: 'Market-Based Pricing',
        content: 'Set prices based on what customers are willing to pay and what competitors charge.'
      }
    ]
  },
  // No-Code Builder Modules
  'nocode-1': {
    title: 'Introduction to No-Code',
    content: [
      {
        type: 'text',
        content: 'No-code development allows you to build websites and apps without writing traditional code. Perfect for young entrepreneurs!'
      },
      {
        type: 'section',
        title: 'What is No-Code?',
        content: 'No-code platforms let you build digital products using visual interfaces instead of writing code. You can drag and drop elements, configure settings, and create complex functionality without programming knowledge.'
      },
      {
        type: 'section',
        title: 'Popular No-Code Platforms',
        content: '1. Webflow: Create professional websites\n2. Bubble: Build web applications\n3. Glide: Create mobile apps from spreadsheets\n4. Airtable: Build databases and workflows\n5. Zapier: Automate tasks between apps'
      }
    ],
    questions: [
      {
        question: 'What is the main advantage of no-code development?',
        options: ['It requires no learning', 'It allows rapid prototyping', 'It never needs updates', 'It works offline only'],
        correct: 1,
        explanation: 'No-code allows rapid prototyping and faster development cycles compared to traditional coding.'
      }
    ]
  },
  'nocode-2': {
    title: 'Design Fundamentals',
    content: [
      {
        type: 'text',
        content: 'Good design is crucial for creating professional websites and apps. Learn the key principles that will make your projects look amazing.'
      },
      {
        type: 'section',
        title: 'Color Theory',
        content: '• Primary colors: Red, Blue, Yellow\n• Secondary colors: Green, Purple, Orange\n• Color harmony: Use complementary or analogous colors\n• Brand colors: Choose colors that match your brand personality'
      },
      {
        type: 'section',
        title: 'Typography',
        content: '• Font families: Serif, Sans-serif, Display, Script\n• Font pairing: Combine fonts that complement each other\n• Hierarchy: Use different sizes and weights\n• Readability: Ensure text is easy to read'
      }
    ],
    questions: [
      {
        question: 'What creates the strongest visual hierarchy?',
        options: ['Color only', 'Size and contrast', 'Animation', 'Sound'],
        correct: 1,
        explanation: 'Size and contrast are the most effective ways to create visual hierarchy in design.'
      }
    ]
  },
  'nocode-3': {
    title: 'Webflow Mastery',
    content: [
      {
        type: 'text',
        content: 'Webflow is a powerful platform for building professional websites without coding.'
      },
      {
        type: 'section',
        title: 'Getting Started',
        content: '• Understanding the interface\n• Setting up your first project\n• Working with the Navigator\n• Using the Style panel\n• Managing assets'
      },
      {
        type: 'section',
        title: 'Responsive Design',
        content: '• Mobile-first approach\n• Breakpoints\n• Flexible layouts\n• Testing on different devices'
      }
    ],
    questions: [
      {
        question: 'What is a breakpoint in responsive design?',
        options: ['A bug in the code', 'A screen size where layout changes', 'A broken link', 'A design mistake'],
        correct: 1,
        explanation: 'Breakpoints are specific screen sizes where your layout adapts to provide the best experience.'
      }
    ]
  },
  'nocode-4': {
    title: 'E-commerce Setup',
    content: [
      {
        type: 'text',
        content: 'Learn how to set up a professional online store without coding.'
      },
      {
        type: 'section',
        title: 'Store Basics',
        content: '• Product catalog setup\n• Payment gateway integration\n• Shipping options\n• Tax settings'
      },
      {
        type: 'section',
        title: 'Inventory Management',
        content: '• Stock tracking\n• Order processing\n• Customer management\n• Analytics and reporting'
      }
    ],
    questions: [
      {
        question: 'What is essential for e-commerce success?',
        options: ['Complex animations', 'Simple checkout process', 'Many colors', 'Loud music'],
        correct: 1,
        explanation: 'A simple, streamlined checkout process is crucial for e-commerce conversion rates.'
      }
    ]
  },
  'nocode-5': {
    title: 'App Development',
    content: [
      {
        type: 'text',
        content: 'Create mobile and web apps using no-code platforms.'
      },
      {
        type: 'section',
        title: 'App Planning',
        content: '• Define your app features\n• Create user flows\n• Plan data structure\n• Choose the right platform'
      },
      {
        type: 'section',
        title: 'Building with No-Code',
        content: '• Interface design\n• Data connections\n• User authentication\n• Testing and feedback'
      }
    ],
    questions: [
      {
        question: 'What should you do first when building an app?',
        options: ['Choose colors', 'Plan features and flow', 'Add animations', 'Launch it'],
        correct: 1,
        explanation: 'Planning features and user flow is crucial before starting development.'
      }
    ]
  },
  'nocode-6': {
    title: 'Launch & Scale',
    content: [
      {
        type: 'text',
        content: 'Learn how to launch and grow your no-code project successfully.'
      },
      {
        type: 'section',
        title: 'Launch Preparation',
        content: '• Performance testing\n• Security checks\n• Analytics setup\n• Backup procedures'
      },
      {
        type: 'section',
        title: 'Growth Strategies',
        content: '• Marketing basics\n• User feedback\n• Continuous improvement\n• Scaling infrastructure'
      }
    ],
    questions: [
      {
        question: 'What is most important for scaling a no-code business?',
        options: ['More features', 'User feedback and iteration', 'Complex designs', 'Expensive tools'],
        correct: 1,
        explanation: 'User feedback and continuous iteration are key to scaling successfully.'
      }
    ]
  }
};

function initializeUserProgress() {
  const currentUser = JSON.parse(localStorage.getItem('currentUser'));
  if (!currentUser) return null;
  
  let progress = JSON.parse(localStorage.getItem(`progress_${currentUser.username}`)) || {
    completedModules: [],
    inProgress: [],
    totalModules: Object.keys(moduleData).length
  };
  
  localStorage.setItem(`progress_${currentUser.username}`, JSON.stringify(progress));
  return progress;
}

function updateModuleProgress(moduleId, status) {
  const currentUser = JSON.parse(localStorage.getItem('currentUser'));
  if (!currentUser) return;
  
  let progress = JSON.parse(localStorage.getItem(`progress_${currentUser.username}`));
  
  if (status === 'completed') {
    if (!progress.completedModules.includes(moduleId)) {
      progress.completedModules.push(moduleId);
      // Remove from in-progress if it was there
      progress.inProgress = progress.inProgress.filter(id => id !== moduleId);
    }
  } else if (status === 'in-progress') {
    if (!progress.inProgress.includes(moduleId) && !progress.completedModules.includes(moduleId)) {
      progress.inProgress.push(moduleId);
    }
  }
  
  localStorage.setItem(`progress_${currentUser.username}`, JSON.stringify(progress));
  updateModuleUI();
}

function isModuleLocked(moduleId) {
  const module = moduleData[moduleId];
  if (!module.locked) return false;
  
  const currentUser = JSON.parse(localStorage.getItem('currentUser'));
  if (!currentUser) return true;
  
  const progress = JSON.parse(localStorage.getItem(`progress_${currentUser.username}`));
  if (!progress) return true;
  
  return !progress.completedModules.includes(module.dependsOn);
}

function updateModuleUI() {
  const progress = initializeUserProgress();
  if (!progress) return;
  
  const moduleCards = document.querySelectorAll('.module-card');
  moduleCards.forEach(card => {
    const moduleId = card.dataset.moduleId;
    
    // Reset classes
    card.classList.remove('completed', 'in-progress', 'locked');
    
    // Update status
    if (progress.completedModules.includes(moduleId)) {
      card.classList.add('completed');
      const status = card.querySelector('.module-status');
      if (status) status.textContent = '✓';
    } else if (progress.inProgress.includes(moduleId)) {
      card.classList.add('in-progress');
    }
    
    // Check if module should be locked
    if (isModuleLocked(moduleId)) {
      card.classList.add('locked');
    }
  });
  
  // Update progress stats
  const completedCount = progress.completedModules.length;
  const totalModules = progress.totalModules;
  const progressPercent = Math.round((completedCount / totalModules) * 100);
  
  const statsContainer = document.querySelector('.progress-stats');
  if (statsContainer) {
    statsContainer.innerHTML = `
      <div class="stat-card">
        <h3>${completedCount}</h3>
        <p>Modules Completed</p>
      </div>
      <div class="stat-card">
        <h3>${progressPercent}%</h3>
        <p>Overall Progress</p>
      </div>
      <div class="stat-card">
        <h3>${totalModules - completedCount}</h3>
        <p>Modules Remaining</p>
      </div>
    `;
  }
}

// Function to load module content
function loadModuleContent(moduleId) {
  const module = moduleData[moduleId];
  if (!module) return false;

  const contentContainer = document.getElementById('module-content');
  if (!contentContainer) return false;

  let htmlContent = `
    <h1>${module.title}</h1>
    <div class="module-sections">
  `;

  module.content.forEach(section => {
    if (section.type === 'text') {
      htmlContent += `<p class="module-text">${section.content}</p>`;
    } else if (section.type === 'section') {
      htmlContent += `
        <div class="module-section">
          <h3>${section.title}</h3>
          <p>${section.content}</p>
        </div>
      `;
    }
  });

  htmlContent += '</div>';
  contentContainer.innerHTML = htmlContent;
  contentContainer.style.display = 'block';
  return true;
}

// Handle quiz submission
function handleQuizSubmit(moduleId) {
  updateModuleProgress(moduleId, 'completed');
  
  // Show completion message
  const quizContainer = document.querySelector('.quiz-container');
  if (quizContainer) {
    quizContainer.innerHTML = `
      <div class="completion-message">
        <h2>🎉 Congratulations!</h2>
        <p>You've completed this module successfully.</p>
        <a href="learning.html" class="btn primary mt-24">Return to Learning Hub</a>
      </div>
    `;
  }
}

// Initialize modules when page loads
document.addEventListener('DOMContentLoaded', () => {
  updateModuleUI();
  
  // Add click handlers for module cards
  const moduleCards = document.querySelectorAll('.module-card');
  moduleCards.forEach(card => {
    card.addEventListener('click', () => {
      const moduleId = card.dataset.moduleId;
      if (!isModuleLocked(moduleId)) {
        updateModuleProgress(moduleId, 'in-progress');
        window.location.href = `module.html?id=${moduleId}`;
      }
    });
  });
  
  const mainBody = document.getElementById('main-body');
  if (mainBody) {
    mainBody.style.display = 'block';
  }
  
  // Check for module parameter in URL
  const urlParams = new URLSearchParams(window.location.search);
  const moduleId = urlParams.get('id');
  if (moduleId) {
    loadModuleContent(moduleId);
  }
});
