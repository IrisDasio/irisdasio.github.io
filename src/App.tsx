import { For, Show, createMemo, createSignal, onCleanup, onMount } from "solid-js";

const projects = [
  {
    id: "cloud-architecture", category: "CLOUD", number: "01", year: "2026",
    title: "AWS Reference Architecture",
    subtitle: "확장 가능한 웹 서비스 인프라 설계",
    description: "사용자 규모와 운영 요구사항에 따라 네트워크 경계부터 정적 콘텐츠, 컴퓨팅, 데이터 계층까지 서비스의 전체 흐름을 설계한 아키텍처 실습.",
    stack: ["AWS", "VPC", "EC2", "ALB", "RDS", "S3", "CloudFront"],
    points: ["퍼블릭·프라이빗 서브넷과 가용 영역 구조 설계", "Route 53부터 데이터 계층까지 요청 흐름 구체화", "단일 사용자와 1,000명 규모의 설계 차이 비교"],
    href: "https://github.com/IrisDasio/261207_arch", linkLabel: "아키텍처 살펴보기"
  },
  {
    id: "reservation", category: "BACKEND", number: "02", year: "2026",
    title: "Resource Reservation",
    subtitle: "회의실 · 공유 장비 예약 시스템",
    description: "실제 조직의 자원 운영을 가정해 중복 예약, 장비 수리 상태, 승인 정책, 노쇼 기록 등 운영 과정에서 발생하는 문제를 도메인과 API에 반영한 프로젝트.",
    stack: ["Java 21", "Spring Boot", "MySQL", "Docker", "JWT", "REST API"],
    points: ["회의실 즉시 예약과 장비 관리자 승인 정책 분리", "자원 인스턴스 단위의 상태 및 예약 충돌 고려", "Docker Compose로 실행 환경 패키징"],
    href: "https://github.com/IrisDasio", linkLabel: "GitHub에서 더 보기"
  },
  {
    id: "web-mobile", category: "PRODUCT", number: "03", year: "2024—2026",
    title: "Web & Mobile Products",
    subtitle: "아이디어를 실제 서비스로 연결한 MVP",
    description: "여행 동행 매칭, 여행사 예약, 배우와 기업 간 공고 연결 등 다양한 제품에서 기획과 설계부터 구현, API 연동과 배포까지 참여.",
    stack: ["Next.js", "React", "TypeScript", "Flutter", "Dart", "GraphQL", "REST"],
    points: ["Next.js·Flutter 기반 프론트엔드 메인 개발", "공통 컴포넌트·Custom Hooks·Providers 구조화", "기존 GraphQL API를 REST API로 전환"],
    href: "https://github.com/IrisDasio", linkLabel: "GitHub 프로필"
  },
  {
    id: "engineering", category: "ENGINEERING", number: "04", year: "ONGOING",
    title: "Engineering Workflow",
    subtitle: "반복을 줄이고, 팀의 맥락을 남기는 일",
    description: "문제 해결 과정을 개인의 기억에만 남기지 않도록 트러블슈팅과 반복 작업을 기록하고, 팀이 재사용할 수 있는 구조를 만드는 데 집중.",
    stack: ["Git", "GitHub", "Notion", "Figma", "Documentation"],
    points: ["요구사항과 도메인 흐름을 먼저 구조화", "문제 원인·해결 과정·재발 방지 문서화", "유지보수성과 협업 비용을 고려한 공통 구조 개선"],
    href: "https://github.com/IrisDasio", linkLabel: "GitHub 프로필"
  }
];

const skillGroups = [
  { name: "CLOUD & INFRA", icon: "cloud", level: "LEARNING / LAB", skills: ["AWS", "VPC", "EC2", "S3", "RDS", "IAM", "Route 53", "CloudFront", "ALB"] },
  { name: "DEVOPS & OPS", icon: "terminal", level: "LEARNING / LAB", skills: ["Docker", "Docker Compose", "Linux", "CI/CD", "Monitoring", "Networking"] },
  { name: "APPLICATION", icon: "code", level: "PROJECT EXPERIENCE", skills: ["Next.js", "React", "TypeScript", "Flutter", "Dart", "Spring Boot", "REST API", "GraphQL"] },
  { name: "WORKFLOW", icon: "layers", level: "PROJECT EXPERIENCE", skills: ["Git / GitHub", "Notion", "Figma", "Requirements", "Technical Writing"] }
];

const journey = [
  { code: "01 / DISCOVER", title: "시스템을 이해하다", text: "요구사항과 도메인을 파악하고, 사용자 관점에서 문제를 정의합니다." },
  { code: "02 / BUILD", title: "직접 만들고 연결하다", text: "웹·모바일 클라이언트부터 API, 데이터 흐름까지 제품 개발을 경험했습니다." },
  { code: "03 / OPERATE", title: "인프라와 운영으로 확장하다", text: "AWS 네트워크, 컴퓨팅, 데이터, 컨테이너와 배포 자동화를 실습합니다." },
  { code: "04 / IMPROVE", title: "장애를 가정하고 개선하다", text: "헬스 체크, 관측 가능성, 보안, 비용을 고려하는 엔지니어로 성장합니다." }
];

function Icon(props: { name: string; size?: number }) {
  const common = { width: props.size || 20, height: props.size || 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": 1.7, "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": true };
  return <svg {...common}>
    <Show when={props.name === "arrow"}><path d="M5 12h14M12 5l7 7-7 7" /></Show>
    <Show when={props.name === "external"}><path d="M14 3h7v7M10 14 21 3M19 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h6" /></Show>
    <Show when={props.name === "github"}><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-.9-2.7c3-.3 6.1-1.5 6.1-6.7a5.2 5.2 0 0 0-1.4-3.6 4.8 4.8 0 0 0-.1-3.6s-1.2-.4-3.7 1.4a13 13 0 0 0-6.7 0C5.8 1.1 4.6 1.5 4.6 1.5a4.8 4.8 0 0 0-.1 3.6A5.2 5.2 0 0 0 3.1 8.7c0 5.2 3.1 6.4 6.1 6.7a3.4 3.4 0 0 0-.9 2.7V22" /></Show>
    <Show when={props.name === "cloud"}><path d="M20 16.2A4.5 4.5 0 0 0 18 7.7a6 6 0 0 0-11.6 1.7A4 4 0 0 0 7 17.3h12" /></Show>
    <Show when={props.name === "terminal"}><rect x="3" y="4" width="18" height="16" rx="2"/><path d="m7 9 3 3-3 3m6 0h4"/></Show>
    <Show when={props.name === "code"}><path d="m8 8-4 4 4 4m8-8 4 4-4 4m-3-11-2 14"/></Show>
    <Show when={props.name === "layers"}><path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5"/></Show>
    <Show when={props.name === "menu"}><path d="M4 7h16M4 12h16M4 17h16"/></Show>
    <Show when={props.name === "spark"}><path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Zm7 12 .9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15Z"/></Show>
    <Show when={props.name === "mail"}><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></Show>
  </svg>;
}

function ThreeScene() {
  let host!: HTMLDivElement;
  onMount(() => {
    let renderer: any, frame = 0, observer: IntersectionObserver | undefined;
    let disposed = false;
    let scene: any, camera: any, mesh: any, points: any, material: any;
    let pointerX = 0, pointerY = 0, targetX = 0, targetY = 0;
    const boot = async () => {
      try {
        const url = "https://esm.sh/three@0.182.0";
        const THREE: any = await import(/* @vite-ignore */ url);
        if (disposed || !host) return;
        scene = new THREE.Scene();
        camera = new THREE.PerspectiveCamera(42, host.clientWidth / Math.max(host.clientHeight, 1), .1, 100);
        camera.position.z = 8.5;
        renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.7));
        renderer.setSize(host.clientWidth, host.clientHeight);
        renderer.setClearColor(0x000000, 0);
        host.appendChild(renderer.domElement);
        const geometry = new THREE.IcosahedronGeometry(2.25, 5);
        const position = geometry.attributes.position;
        const original = position.array.slice();
        material = new THREE.MeshBasicMaterial({ color: 0x8fffe0, wireframe: true, transparent: true, opacity: .27 });
        mesh = new THREE.Mesh(geometry, material);
        scene.add(mesh);
        const count = 850;
        const coords = new Float32Array(count * 3);
        for (let i = 0; i < count; i++) {
          const radius = 2.8 + Math.random() * 2.8;
          const theta = Math.random() * Math.PI * 2;
          const phi = Math.acos(2 * Math.random() - 1);
          coords[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
          coords[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
          coords[i * 3 + 2] = radius * Math.cos(phi);
        }
        const pGeo = new THREE.BufferGeometry();
        pGeo.setAttribute("position", new THREE.BufferAttribute(coords, 3));
        points = new THREE.Points(pGeo, new THREE.PointsMaterial({ color: 0x75e7d0, size: .018, transparent: true, opacity: .7 }));
        scene.add(points);
        const clock = new THREE.Clock();
        const animate = () => {
          if (disposed) return;
          frame = requestAnimationFrame(animate);
          const t = clock.getElapsedTime();
          targetX += (pointerY * .22 - targetX) * .025;
          targetY += (pointerX * .28 - targetY) * .025;
          mesh.rotation.y = t * .075 + targetY;
          mesh.rotation.x = Math.sin(t * .12) * .13 + targetX;
          points.rotation.y = -t * .025;
          points.rotation.x = t * .018;
          const arr = position.array as Float32Array;
          for (let i = 0; i < arr.length; i += 3) {
            const pulse = 1 + Math.sin(t * .7 + original[i] * 2.1 + original[i + 1]) * .012;
            arr[i] = original[i] * pulse;
            arr[i + 1] = original[i + 1] * pulse;
            arr[i + 2] = original[i + 2] * pulse;
          }
          position.needsUpdate = true;
          renderer.render(scene, camera);
        };
        animate();
        const resize = () => {
          if (!renderer || !camera) return;
          const w = host.clientWidth, h = Math.max(host.clientHeight, 1);
          camera.aspect = w / h; camera.updateProjectionMatrix(); renderer.setSize(w, h);
        };
        observer = new IntersectionObserver(entries => {
          if (entries[0]?.isIntersecting) resize();
        });
        observer.observe(host);
        window.addEventListener("resize", resize);
        onCleanup(() => window.removeEventListener("resize", resize));
      } catch (error) {
        console.warn("3D scene could not be initialized; CSS atmosphere remains active.", error);
      }
    };
    const move = (event: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      pointerX = ((event.clientX - rect.left) / rect.width - .5) * 2;
      pointerY = ((event.clientY - rect.top) / rect.height - .5) * 2;
    };
    host.addEventListener("pointermove", move);
    void boot();
    onCleanup(() => {
      disposed = true;
      cancelAnimationFrame(frame);
      observer?.disconnect();
      host.removeEventListener("pointermove", move);
      if (mesh) { mesh.geometry.dispose(); mesh.material.dispose(); }
      if (points) { points.geometry.dispose(); points.material.dispose(); }
      renderer?.dispose();
      renderer?.domElement?.remove();
    });
  });
  return <div class="three-stage" ref={host} aria-hidden="true"><div class="fallback-orb" /><div class="orbit orbit-one"/><div class="orbit orbit-two"/><div class="orbital-label label-a">CLOUD / 01</div><div class="orbital-label label-b">BUILD · SHIP · SCALE</div></div>;
}

export default function App() {
  const [filter, setFilter] = createSignal("ALL");
  const [menuOpen, setMenuOpen] = createSignal(false);
  const [scrolled, setScrolled] = createSignal(false);
  const [activeSection, setActiveSection] = createSignal("home");
  const filteredProjects = createMemo(() => filter() === "ALL" ? projects : projects.filter(p => p.category === filter()));
  const categories = ["ALL", "CLOUD", "BACKEND", "PRODUCT", "ENGINEERING"];

  onMount(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    const nodes = document.querySelectorAll("[data-reveal]");
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          const id = entry.target.getAttribute("id");
          if (id) setActiveSection(id);
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: .12, rootMargin: "0px 0px -40px 0px" });
    nodes.forEach(node => revealObserver.observe(node));
    const sections = document.querySelectorAll("main section[id], .hero[id]");
    const navObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) setActiveSection(entry.target.id);
    }), { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach(section => navObserver.observe(section));
    onCleanup(() => {
      window.removeEventListener("scroll", onScroll);
      revealObserver.disconnect();
      navObserver.disconnect();
    });
  });

  return <>
    <div class="noise" aria-hidden="true"/>
    <header classList={{ "site-header": true, "is-scrolled": scrolled() }}>
      <nav class="nav shell" aria-label="Main navigation">
        <a class="brand" href="#home" onClick={() => setMenuOpen(false)}><span class="brand-symbol">I<span>.</span></span><span>IRIS<span class="brand-muted">DASIO</span></span></a>
        <button class="menu-toggle" aria-label="메뉴 열기" aria-expanded={menuOpen()} onClick={() => setMenuOpen(!menuOpen())}><Icon name="menu" size={22}/></button>
        <div classList={{ "nav-links": true, "nav-open": menuOpen() }}>
          <a classList={{ active: activeSection() === "about" }} href="#about" onClick={() => setMenuOpen(false)}>ABOUT</a>
          <a classList={{ active: activeSection() === "skills" }} href="#skills" onClick={() => setMenuOpen(false)}>STACK</a>
          <a classList={{ active: activeSection() === "projects" }} href="#projects" onClick={() => setMenuOpen(false)}>WORK</a>
          <a class="nav-contact" href="#contact" onClick={() => setMenuOpen(false)}>LET'S TALK <Icon name="arrow" size={15}/></a>
        </div>
      </nav>
    </header>

    <main>
      <section class="hero" id="home">
        <div class="hero-grid shell">
          <div class="hero-content">
            <div class="availability"><span class="pulse-dot"/> OPEN TO OPPORTUNITIES <span class="availability-line"/></div>
            <p class="hero-overline">CLOUD ENGINEER · DEVOPS · INFRASTRUCTURE</p>
            <h1>From <span class="outline-text">Code</span><br/>To <span class="gradient-text">Cloud.</span></h1>
            <p class="hero-description">애플리케이션을 이해하는 시선으로<br class="desktop-break"/> 더 안정적인 인프라와 운영을 설계합니다.</p>
            <p class="hero-subcopy">제품을 만들고 배포해 본 경험을 바탕으로, 이제는 서비스가 <strong>어떻게 연결되고 · 배포되고 · 운영되는지</strong> 그 전체를 탐구합니다.</p>
            <div class="hero-actions">
              <a class="btn btn-primary" href="#projects"><span>EXPLORE MY WORK</span><Icon name="arrow" size={17}/></a>
              <a class="btn btn-ghost" href="https://github.com/IrisDasio" target="_blank" rel="noopener noreferrer"><Icon name="github" size={18}/> GITHUB <Icon name="external" size={13}/></a>
            </div>
            <div class="hero-meta"><span>BASED IN SOUTH KOREA</span><span class="meta-separator">/</span><span>ALWAYS LEARNING, ALWAYS BUILDING</span></div>
          </div>
          <div class="hero-visual"><ThreeScene/><div class="visual-caption"><span>FIG 01.</span> SYSTEMS IN MOTION</div><div class="visual-cross cross-a">+</div><div class="visual-cross cross-b">+</div></div>
        </div>
        <div class="hero-bottom shell"><span>SCROLL TO EXPLORE</span><div class="scroll-line"><i/></div><span class="hero-bottom-right">01 — 05</span></div>
      </section>

      <div class="ticker" aria-label="관심 분야"><div class="ticker-track">{Array.from({length: 2}, () => ["CLOUD ARCHITECTURE", "AUTOMATION", "RELIABILITY", "OBSERVABILITY", "INFRASTRUCTURE"].map((word, i) => <span class="ticker-item">{word}<b>✳</b></span>))}</div></div>

      <section class="about section shell" id="about" data-reveal>
        <div class="section-index"><span>01</span><i/> THE PERSON BEHIND THE TERMINAL</div>
        <div class="about-layout">
          <div class="about-heading"><p class="micro-label">A LITTLE INTRODUCTION</p><h2>서비스를 만드는 일에서<br/><span class="gradient-text">서비스를 지키는 일까지.</span></h2></div>
          <div class="about-copy"><p class="lead-copy">저는 코드 한 줄이 사용자에게 닿기까지의 모든 과정이 궁금한 엔지니어입니다.</p><p>작은 개발 조직에서 기획과 요구사항 정리, UI/UX 설계부터 Next.js·Flutter 기반 클라이언트 개발, API 연동과 배포까지 폭넓게 경험했습니다. 역할의 경계를 넘나들며 제품이 만들어지는 전체 흐름을 배웠습니다.</p><p>이 경험은 자연스럽게 인프라에 대한 관심으로 이어졌습니다. 이제 AWS와 컨테이너, 네트워크, 자동화와 모니터링을 직접 실습하며 <strong>개발과 운영을 함께 이해하는 엔지니어</strong>를 목표로 성장하고 있습니다.</p><div class="signature">Curiosity is my infrastructure. <span>— Iris</span></div></div>
        </div>
        <div class="principle-grid">
          <article class="principle-card"><span class="principle-no">01 / UNDERSTAND</span><Icon name="layers" size={25}/><h3>전체 흐름을 이해하기</h3><p>기능 단위에 머물지 않고 사용자 요청부터 데이터와 인프라까지 연결해서 봅니다.</p></article>
          <article class="principle-card"><span class="principle-no">02 / DESIGN</span><Icon name="spark" size={25}/><h3>실패를 고려해 설계하기</h3><p>정상 동작뿐 아니라 장애와 예외 상황, 보안과 운영 가능성을 함께 고민합니다.</p></article>
          <article class="principle-card"><span class="principle-no">03 / AUTOMATE</span><Icon name="terminal" size={25}/><h3>반복을 자동화하기</h3><p>다시 발생하는 문제는 기록하고, 반복 작업은 더 단순하고 안전하게 개선합니다.</p></article>
        </div>
      </section>

      <section class="stack-section" id="skills" data-reveal>
        <div class="shell">
          <div class="section-index"><span>02</span><i/> TOOLS OF THE TRADE</div>
          <div class="section-heading-row"><div><p class="micro-label">MY TOOLKIT</p><h2>Curious mind.<br/><span class="gradient-text">Growing stack.</span></h2></div><p class="heading-aside">실제 프로젝트에서 사용한 기술과<br/>현재 학습·실습 중인 영역을 구분했습니다.</p></div>
          <div class="stack-grid"><For each={skillGroups}>{(group, index) => <article class="stack-card"><div class="stack-card-top"><span class="stack-icon"><Icon name={group.icon} size={21}/></span><span class="stack-number">0{index()+1}</span></div><h3>{group.name}</h3><p class="stack-level">{group.level}</p><div class="stack-tags"><For each={group.skills}>{(skill, i) => <span classList={{ "skill-chip": true, "chip-highlight": index() === 0 && i < 3 || index() === 2 && i < 4 }}>{skill}</span>}</For></div></article>}</For></div>
          <p class="stack-footnote"><span>ⓘ</span> Cloud &amp; DevOps 영역은 현재 학습 및 개인 실습 중심이며, 운영 환경에서의 숙련도를 의미하지 않습니다.</p>
        </div>
      </section>

      <section class="work-section shell" id="projects" data-reveal>
        <div class="section-index"><span>03</span><i/> SELECTED PROJECTS & EXPERIMENTS</div>
        <div class="section-heading-row"><div><p class="micro-label">THINGS I'VE BUILT</p><h2>Ideas into <span class="gradient-text">reality.</span></h2></div><p class="heading-aside">작은 실험부터 실제 제품 개발까지.<br/>각 경험에서 배운 문제 해결의 기록입니다.</p></div>
        <div class="project-toolbar"><span>FILTER BY DISCIPLINE</span><div class="filter-list"><For each={categories}>{category => <button classList={{ "filter-btn": true, selected: filter() === category }} onClick={() => setFilter(category)}>{category}</button>}</For></div></div>
        <div class="project-grid"><For each={filteredProjects()}>{project => <article class="project-card"><div class="project-card-top"><span class="project-category"><i/>{project.category}</span><span class="project-year">{project.year}</span></div><div class="project-number">{project.number}</div><h3>{project.title}</h3><p class="project-subtitle">{project.subtitle}</p><p class="project-description">{project.description}</p><ul class="project-points"><For each={project.points}>{point => <li>{point}</li>}</For></ul><div class="project-stack"><For each={project.stack}>{item => <span>{item}</span>}</For></div><a class="project-link" href={project.href} target="_blank" rel="noopener noreferrer"><span>{project.linkLabel}</span><Icon name="arrow" size={17}/></a></article>}</For></div>
        <div class="projects-note"><span>✳</span> More experiments are always in progress. <a href="https://github.com/IrisDasio" target="_blank" rel="noopener noreferrer">Explore all repositories <Icon name="external" size={12}/></a></div>
      </section>

      <section class="journey-section" id="journey" data-reveal>
        <div class="shell"><div class="section-index"><span>04</span><i/> THE JOURNEY SO FAR</div><div class="section-heading-row"><div><p class="micro-label">EVOLVING BY DOING</p><h2>Learn. Build. <span class="gradient-text">Operate.</span></h2></div><p class="heading-aside">지식으로 끝내지 않고 직접 구성하고,<br/>문제를 가정하고, 해결하는 과정을 반복합니다.</p></div>
          <div class="journey-list"><For each={journey}>{(item, i) => <article class="journey-item"><span class="journey-code">{item.code}</span><div class="journey-marker"><i/></div><div class="journey-text"><h3>{item.title}</h3><p>{item.text}</p></div><span class="journey-arrow">↗</span></article>}</For></div>
          <div class="journey-quote"><span class="quote-mark">“</span><p>서버가 켜져 있는가를 넘어,<br/><strong>사용자에게 서비스가 정상적인가</strong>를 묻는 엔지니어가 되겠습니다.</p><span class="quote-caption">MY OPERATING PRINCIPLE</span></div>
        </div>
      </section>

      <section class="contact-section shell" id="contact" data-reveal>
        <div class="contact-card"><div class="contact-glow"/><div class="section-index"><span>05</span><i/> HAVE A PROJECT IN MIND?</div><p class="micro-label">LET'S CONNECT</p><h2>Build something<br/><span class="gradient-text">that matters.</span></h2><p class="contact-copy">좋은 동료와 함께 배우고, 더 나은 시스템을 만드는 일에 열려 있습니다.<br/>새로운 기회와 기술적인 대화를 기다립니다.</p><a class="btn btn-primary contact-button" href="https://github.com/IrisDasio" target="_blank" rel="noopener noreferrer"><Icon name="github" size={18}/> FIND ME ON GITHUB <Icon name="arrow" size={17}/></a><div class="contact-decoration">IRIS<br/>DASIO<span>© 2026</span></div></div>
      </section>
    </main>

    <footer class="footer shell"><a class="brand footer-brand" href="#home"><span class="brand-symbol">I<span>.</span></span><span>IRIS<span class="brand-muted">DASIO</span></span></a><span class="footer-center">DESIGNED & BUILT WITH CURIOSITY.</span><a class="back-top" href="#home">BACK TO TOP ↑</a><span class="footer-copy">© {new Date().getFullYear()} IRIS DASIO</span></footer>
  </>;
}
