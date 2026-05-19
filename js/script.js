/* FULL JS extracted */

    const cursor = document.getElementById('cursor');
    const follower = document.getElementById('cursor-follower');
    let mx = 0, my = 0, fx = 0, fy = 0;
    document.addEventListener('mousemove', e => {
      mx = e.clientX; my = e.clientY;
      cursor.style.transform = `translate(${mx}px,${my}px) translate(-50%,-50%)`;
    });
    (function anim(){
      fx += (mx - fx) * 0.12;
      fy += (my - fy) * 0.12;
      follower.style.transform = `translate(${fx}px,${fy}px) translate(-50%,-50%)`;
      requestAnimationFrame(anim);
    })();

    document.querySelectorAll('a, button').forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursor.style.transform = `translate(${mx}px,${my}px) translate(-50%,-50%) scale(2.5)`;
        follower.style.opacity = '0.2';
      });
      el.addEventListener('mouseleave', () => {
        cursor.style.transform = `translate(${mx}px,${my}px) translate(-50%,-50%) scale(1)`;
        follower.style.opacity = '0.5';
      });
    });

    window.addEventListener('load', () => {
      setTimeout(() => document.getElementById('page-loader').classList.add('hidden'), 1000);
    });

    const nav = document.getElementById('nav');
    window.addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 60));

    const obs = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        obs.unobserve(e.target);
      }
    }), { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(el => obs.observe(el));

    document.getElementById('nav-toggle').addEventListener('click', () => {
      const nl = document.querySelector('.nav-links');
      const open = nl.style.display === 'flex';
      Object.assign(nl.style, {
        display: open ? 'none' : 'flex',
        flexDirection: 'column',
        position: 'absolute',
        top: '70px',
        left: '0',
        right: '0',
        background: 'rgba(8,8,16,0.97)',
        padding: '24px',
        gap: '20px',
        backdropFilter: 'blur(14px)',
        borderBottom: '1px solid rgba(255,255,255,0.07)'
      });
    });

    document.querySelectorAll('.filter-btn').forEach(btn => {
      btn.addEventListener('click', function() {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        const filter = this.dataset.filter;
        document.querySelectorAll('.project-card').forEach(card => {
          const match = filter === 'all' || card.dataset.cat === filter;
          card.style.display = match ? 'flex' : 'none';
        });
      });
    });

document.addEventListener("DOMContentLoaded", () => {
  const video = document.getElementById("myVideo");
  const playBtn = document.getElementById("playBtn");

  if (video && playBtn) {
    playBtn.addEventListener("click", () => {
      video.play();
      playBtn.style.display = "none";
      document.querySelectorAll(".play-ripple").forEach(el => el.style.display = "none");
    });
  }
});
  