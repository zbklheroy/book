// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
  // 初始化动画
  initAnimations();
  
  // 初始化图书分类点击事件
  initCategoryEvents();
  
  // 初始化推荐图书滚动
  initBookScroll();
});

// 初始化动画
function initAnimations() {
  const animatedElements = document.querySelectorAll('.fade-in');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1
  });
  
  animatedElements.forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    element.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observer.observe(element);
  });
}

// 初始化图书分类点击事件
function initCategoryEvents() {
  const categoryItems = document.querySelectorAll('.category-item');
  
  categoryItems.forEach(item => {
    item.addEventListener('click', function() {
      // 移除所有分类的活跃状态
      categoryItems.forEach(i => i.classList.remove('bg-primary', 'text-white'));
      
      // 添加当前分类的活跃状态
      this.classList.add('bg-primary', 'text-white');
      
      // 这里可以添加筛选图书的逻辑
      const category = this.dataset.category;
      console.log('Selected category:', category);
    });
  });
}

// 初始化推荐图书滚动
function initBookScroll() {
  const bookContainer = document.querySelector('.book-scroll-container');
  const scrollButtons = document.querySelectorAll('.scroll-btn');
  
  scrollButtons.forEach(button => {
    button.addEventListener('click', function() {
      const direction = this.dataset.direction;
      const scrollAmount = direction === 'left' ? -300 : 300;
      
      bookContainer.scrollBy({
        left: scrollAmount,
        behavior: 'smooth'
      });
    });
  });
}

// 平滑滚动到指定区域
function scrollToSection(sectionId) {
  const section = document.getElementById(sectionId);
  if (section) {
    section.scrollIntoView({ behavior: 'smooth' });
  }
}

// 导航链接点击事件
const navLinks = document.querySelectorAll('nav a');
navLinks.forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const sectionId = this.getAttribute('href').substring(1);
    scrollToSection(sectionId);
  });
});