import { For } from "solid-js";

const skillGroups = [
  { title: "Cloud & Infrastructure", level: "학습·실습", tone: "warm", tags: ["AWS", "VPC", "EC2", "S3", "RDS", "IAM", "Route 53", "CloudFront", "ALB"] },
  { title: "DevOps & Operations", level: "학습·실습", tone: "warm", tags: ["Docker", "Docker Compose", "Linux", "CI/CD concepts", "Monitoring", "Networking"] },
  { title: "Application Development", level: "프로젝트 경험", tone: "", tags: ["Next.js", "React", "TypeScript", "Flutter", "Dart", "Spring Boot", "REST API", "GraphQL"] },
  { title: "Collaboration & Workflow", level: "", tone: "", tags: ["Git / GitHub", "Notion", "Figma", "Requirements", "Technical documentation"] },
];

const projects = [
  { type: "Cloud Architecture · Study", title: "AWS 웹 서비스 참조 아키텍처", description: "사용자 규모와 운영 요구사항에 따라 웹 서비스 인프라를 설계하고, AWS 관리형 서비스와 네트워크 경계를 학습한 아키텍처 실습입니다.", items: ["VPC와 퍼블릭·프라이빗 서브넷, 가용 영역 구조 설계", "Route 53, CloudFront, S3, ALB, 컴퓨팅·데이터 계층의 역할 정리", "단일 사용자 규모와 확장 상황을 비교하며 설계 선택지 문서화"], link: "https://github.com/IrisDasio/261207_arch", linkText: "저장소 보기" },
  { type: "Backend · Docker", title: "회의실·공유 장비 예약 시스템", description: "실제 운영 상황을 가정해 예약 충돌과 장비 상태, 승인 정책을 정의하고 API와 데이터 모델을 설계한 개인 프로젝트입니다.", items: ["Java 21, Spring Boot, MySQL 기반 백엔드 구성", "Docker Compose로 실행 환경 패키징", "회의실 즉시 예약과 장비 관리자 승인 등 자원별 정책 구분"], link: "https://github.com/IrisDasio", linkText: "GitHub에서 관련 작업 보기" },
  { type: "Web · Mobile Application", title: "웹·모바일 서비스 개발", description: "여행 동행 매칭, 여행사 예약, 배우와 기업 간 공고 연결 등 다양한 MVP 프로젝트에 참여하며 제품 개발의 전 과정을 경험했습니다.", items: ["Next.js·Flutter 기반 클라이언트 개발 주도", "공통 컴포넌트, Custom Hooks, Providers로 구조화", "기존 GraphQL API를 REST API로 전환하는 과정 참여"], link: "https://github.com/IrisDasio", linkText: "GitHub 프로필" },
  { type: "Engineering Mindset", title: "문제 해결과 기술 문서화", description: "반복되는 문제를 개인의 기억에 의존하지 않도록 트러블슈팅과 작업 흐름을 정리하고, 팀이 재사용할 수 있는 형태로 기록했습니다.", items: ["요구사항과 도메인 흐름을 먼저 정리", "문제 원인·해결 과정·재발 방지 내용을 문서화", "유지보수성과 협업 비용을 고려해 공통 구조 개선"], link: "https://github.com/IrisDasio", linkText: "GitHub 프로필" },
];

const learningSteps = [
  { label: "FOUNDATION", title: "네트워크와 AWS 기본 구조", detail: "DNS, VPC, 서브넷, 라우팅, 보안 그룹, IAM 권한 모델" },
  { label: "COMPUTE", title: "애플리케이션 실행 환경", detail: "EC2, 컨테이너, Docker Compose, 로드 밸런싱과 확장" },
  { label: "DATA", title: "데이터와 정적 콘텐츠 운영", detail: "RDS, S3, CloudFront, 백업과 접근 제어" },
  { label: "OPERATE", title: "장애 대응과 자동화", detail: "헬스 체크, 로그·모니터링, 배포 자동화, 비용과 보안 고려" },
];

function ExternalLink(props: { href: string; children: any; class?: string }) {
  return <a class={props.class} href={props.href} target="_blank" rel="noopener noreferrer">{props.children}</a>;
}

export default function App() {
  return (
    <>
      <header class="site-header">
        <nav class="nav wrap" aria-label="주요 메뉴">
          <a class="brand" href="#top"><span class="brand-mark" aria-hidden="true">C</span>Cloud-minded</a>
          <div class="nav-links">
            <a href="#about">소개</a><a href="#skills">기술</a><a href="#projects">프로젝트</a><a class="nav-cta" href="#contact">연락하기 ↗</a>
          </div>
        </nav>
      </header>

      <main id="main">
        <div class="hero" id="top">
          <div class="wrap hero-grid">
            <div>
              <div class="eyebrow"><span class="status-dot" aria-hidden="true"></span> Junior Developer · Cloud &amp; DevOps</div>
              <h1>코드를 이해하고,<br /><span class="accent">운영을 설계하는</span><br />엔지니어를 향해.</h1>
              <p class="hero-copy">안녕하세요. 애플리케이션 개발 경험을 바탕으로 <strong>AWS 클라우드 엔지니어와 DevOps·인프라 엔지니어</strong>를 목표로 성장하고 있습니다. 기능을 만드는 데서 멈추지 않고, 서비스가 안정적으로 배포되고 운영되는 과정까지 이해하는 개발자가 되고 싶습니다.</p>
              <div class="actions">
                <a class="button button-primary" href="#projects">프로젝트 살펴보기 <span aria-hidden="true">↘</span></a>
                <ExternalLink class="button button-secondary" href="https://github.com/IrisDasio">GitHub 방문하기 <span aria-hidden="true">↗</span></ExternalLink>
              </div>
              <p class="hero-note">주니어 개발자 · 실무 경험과 클라우드 학습을 연결하는 중</p>
            </div>
            <aside class="terminal" aria-label="엔지니어링 관심 분야를 표현한 코드 카드">
              <div class="terminal-top" aria-hidden="true"><span></span><span></span><span></span></div>
              <div class="terminal-label">ENGINEERING PRINCIPLES / profile.yml</div>
              <pre><span class="key">focus</span>:
  - <span class="value">cloud infrastructure</span>
  - <span class="value">reliable deployment</span>
  - <span class="value">automation &amp; observability</span>

<span class="key">approach</span>:
  build: understand the application
  operate: design for failure
  improve: automate the repeatable</pre>
              <div class="terminal-foot">LEARN · BUILD · OPERATE · IMPROVE</div>
            </aside>
          </div>
        </div>

        <section id="about">
          <div class="wrap">
            <div class="section-head">
              <div class="section-kicker">01 / About</div>
              <h2>개발의 다음 단계는<br />운영을 이해하는 것이라고 생각합니다.</h2>
              <p class="section-desc">프론트엔드와 모바일 앱, 백엔드 연동을 경험하며 서비스가 동작하는 전체 흐름에 관심을 갖게 되었습니다.</p>
            </div>
            <div class="about-grid">
              <article class="panel"><h3>애플리케이션을 이해하는 개발자</h3><p>작은 개발 조직에서 기획과 요구사항 정리부터 UI/UX 설계, 프론트엔드 구현, API 연동과 배포까지 폭넓게 참여했습니다. Next.js와 Flutter 기반 프로젝트를 경험하며 클라이언트와 서버 사이의 연결, 공통 구조와 유지보수성을 고민했습니다.</p></article>
              <article class="panel"><h3>인프라와 자동화로 관심을 확장</h3><p>이제는 애플리케이션이 어떤 네트워크와 컴퓨팅 환경 위에서 동작하고, 장애를 어떻게 감지하며, 반복 작업을 어떻게 자동화할 수 있는지 학습하고 있습니다. AWS의 핵심 서비스와 컨테이너 기반 배포를 직접 구성하며 운영 관점을 넓히고 있습니다.</p></article>
            </div>
            <div class="principles" aria-label="업무를 대하는 세 가지 원칙">
              <div class="principle"><b>Understand the system</b><span>기능뿐 아니라 요청이 흐르는 전체 구조를 파악합니다.</span></div>
              <div class="principle"><b>Design for reliability</b><span>정상 동작만큼 장애와 예외 상황을 고려합니다.</span></div>
              <div class="principle"><b>Automate the repeatable</b><span>반복되는 작업은 문서화하고 자동화할 방법을 찾습니다.</span></div>
            </div>
          </div>
        </section>

        <section class="skills-section" id="skills">
          <div class="wrap">
            <div class="section-head"><div class="section-kicker">02 / Skills</div><h2>기반을 넓히고 있는 기술 스택</h2><p class="section-desc">실제 프로젝트에서 사용한 개발 기술과 현재 학습 중인 클라우드·운영 기술을 구분해 정리했습니다.</p></div>
            <div class="skill-groups">
              <For each={skillGroups}>{(group) =>
                <article class="skill-card">
                  <h3>{group.title} <span class={`tag ${group.tone}`}>{group.level}</span></h3>
                  <div class="tags"><For each={group.tags}>{(tag, index) => <span class={`tag ${index() < 6 && group.tone === "warm" ? "primary" : ""}`}>{tag}</span>}</For></div>
                </article>
              }</For>
            </div>
            <p class="skill-note">※ 기술 태그는 숙련도 순위가 아닙니다. 클라우드·DevOps 항목은 현재 학습 및 개인 실습 중심이며, 운영 환경에서의 숙련도를 의미하지 않습니다.</p>
          </div>
        </section>

        <section id="projects">
          <div class="wrap">
            <div class="section-head"><div class="section-kicker">03 / Selected Work</div><h2>만들어 본 경험, 확장하고 있는 관점</h2><p class="section-desc">애플리케이션 개발 프로젝트와 클라우드 아키텍처 실습을 통해 서비스의 안쪽과 바깥쪽을 함께 이해하려고 합니다.</p></div>
            <div class="projects">
              <For each={projects}>{(project, index) =>
                <article class="project">
                  <div class="project-top"><span class="project-type">{project.type}</span><span class="project-index">{String(index() + 1).padStart(2, "0")}</span></div>
                  <h3>{project.title}</h3><p>{project.description}</p>
                  <ul><For each={project.items}>{(item) => <li>{item}</li>}</For></ul>
                  <div class="project-links"><ExternalLink href={project.link}>{project.linkText} ↗</ExternalLink></div>
                </article>
              }</For>
            </div>
          </div>
        </section>

        <section class="learning" id="learning">
          <div class="wrap">
            <div class="section-head"><div class="section-kicker">04 / Learning Path</div><h2>배운 것을 구성하고, 장애 상황으로 검증합니다.</h2><p class="section-desc">서비스를 배포하는 것에서 끝내지 않고, 운영 중 마주칠 수 있는 문제를 가정해 원인과 대응 방법을 학습합니다.</p></div>
            <div class="learning-grid">
              <ol class="learning-list"><For each={learningSteps}>{(step) => <li><time>{step.label}</time><div><strong>{step.title}</strong><span>{step.detail}</span></div></li>}</For></ol>
              <aside class="learning-aside"><h3>제가 중요하게 생각하는 질문</h3><p>“서버가 켜져 있는가?”에서 한 걸음 더 나아가 서비스 관점에서 정상인지 확인하고 싶습니다.</p><div class="tags"><span class="tag">어디서 실패했는가?</span><span class="tag">사용자는 영향받는가?</span><span class="tag">다시 발생하지 않게 할 수 있는가?</span></div></aside>
            </div>
          </div>
        </section>

        <section class="contact" id="contact">
          <div class="wrap"><div class="contact-box"><div><div class="section-kicker">05 / Contact</div><h2>함께 배우고, 더 안정적인 서비스를 만듭니다.</h2><p>클라우드·DevOps·인프라 엔지니어로 성장할 기회를 찾고 있습니다.</p></div><ExternalLink class="button button-primary" href="https://github.com/IrisDasio">GitHub로 연결하기 ↗</ExternalLink></div></div>
        </section>
      </main>
      <footer><div class="wrap footer-inner"><span>© {new Date().getFullYear()} Cloud-minded Developer. Built with care.</span><span>SolidJS · Vite · Pretendard &amp; Paperlogy</span></div></footer>
    </>
  );
}
