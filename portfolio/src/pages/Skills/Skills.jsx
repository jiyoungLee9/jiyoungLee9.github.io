// portfolio/src/pages/Skills/Skills.jsx
import styles from './Skills.module.scss'
import Title from '../../components/Title/Title'

// Career Flow — PDF 4p 기준 (2026-12-22 About Me에서 이동). 2026 칸에 Design2Code 작업방식 설계(진행 중) 추가
const CAREER_FLOW = [
  { year: '2002 — 2013', phase: 'Web UI Design',     phaseKr: '웹에이전시 · SI',
    title: '디자인 팀장으로 시작한 UI 실무', desc: '언론사 웹사이트 구축·운영, 지자체·공공기관 홈페이지, 국민건강보험공단·삼성카드 등 웹 UI 디자인과 퍼블리싱',
    stack: 'HTML4 · XHTML · CSS · Photoshop' },
  { year: '2013 — 2017', phase: 'Web Standards',     phaseKr: '공공 웹표준 · 접근성',
    title: '표준과 시스템 UI', desc: '국가기록원 온라인서비스, 한국표준과학연구원 시스템 UI 개발표준, 숲체원 반응형 웹',
    stack: 'HTML5 · CSS3 · jQuery · Bootstrap · KendoUI' },
  { year: '2017 — 2021', phase: 'PL & A11y',         phaseKr: '구축 PL · 인증 획득',
    title: '기획부터 인증까지', desc: '보건복지부 소속기관 반응형 개편과 웹접근성 인증, 코로나19 홈페이지 긴급 구축·운영 PL',
    stack: 'UX 설계 · 반응형 · WA 인증 · GA' },
  { year: '2021 — 2025', phase: 'Platform & System', phaseKr: '플랫폼 · 하이브리드 · 디자인시스템',
    title: '환경에 맞춘 구조 설계', desc: '수자원공사 WebSquare, CJ 원오더 하이브리드앱, 공정위 TOAST UI, 현대캐피탈 디자인시스템 전환 PL',
    stack: 'WebSquare · WebView · Grid · Vue · Figma · WA/MA' },
  { year: '2026 —',      phase: 'AI × Modern',       phaseKr: 'UX 엔지니어',
    title: 'AI로 넓히고, 직접 검수', desc: 'React UI Component, 마이워터(KRDS), CJ 신규 ITSM, Design2Code 작업방식 설계(진행 중)',
    stack: 'React · TS · Tailwind · Storybook · Claude Code · Figma MCP' },
]

const Skills = () => {
  return (
    <section className={styles.main_skills}>
      <Title label="Skills & Expertise" className={styles.heading} />

      <div className={styles.page_main_title}>
          <p className={styles.tit_strong}>어떤 환경에서도 UI의 완성도와 구조를 함께 책임집니다.</p>
          <p className={styles.tit_info}>AI가 없어도 직접 완성하고, AI가 있으면 더 넓은 범위를 같은 기준으로 완성합니다.</p>
      </div>

      {/* Career Flow — PDF 4p와 같은 내용 (2026-12-22 About Me에서 이동: 시기별 기술 흐름 → 아래 기술 분류로 이어짐) */}
      <div className={styles.career}>
        <h3 className={styles.tit}>Career Flow</h3>
        <p className={styles.career_lead}>기술은 바뀌어도, 소스를 먼저 읽고 끝까지 완성하는 방식은 그대로입니다.</p>      
        <ol className={styles.timeline}>
          {CAREER_FLOW.map(({ year, phase, phaseKr, title, desc, stack }) => (
            <li key={year} className={styles.phase}>
              <div className={styles.phase_bar}>
                <span className={styles.phase_year}>{year}</span>
                <strong className={styles.phase_name}>{phase}</strong>
                <span className={styles.phase_kr}>{phaseKr}</span>
              </div>
              <div className={styles.phase_desc}>
                <strong className={styles.phase_tit}>{title}</strong>
                <p>{desc}</p>
                <p className={styles.phase_stack}>{stack}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className={styles.career_note}>
          레거시 · 플랫폼 · 모던을 모두 거쳐 왔기에,<br />
          <strong>어떤 환경에 투입되어도 먼저 읽고 맞춰 설계</strong>할 수 있습니다.
        </p>          
      </div>

      {/* Tech Stack — 분류별 카드 4개. 하단 기술별 상세(Core/Modern/Legacy)는 겹치는 내용이 많아 카드 설명에 흡수 (2026-12-22) */}
      <div className={styles.stack}>
        <h3 className={styles.tit}>Tech Stack</h3>

        <div className={styles.skills_box}>
          <div>
            <h4 className={styles.box_tit}>Legacy</h4>
            <dl className={styles.box_list}>
              <dt className={styles.item_tit}>jQuery / DOM API</dt>
              <dd className={styles.item_text}>레거시 코드의 의도를 파악하고 영향 범위를 최소화하며 수정</dd>
              <dt className={styles.item_tit}>JSP / JSTL 환경</dt>
              <dd className={styles.item_text}>서버 렌더링 기반 퍼블리싱 구조 설계 및 유지보수</dd>
              <dt className={styles.item_tit}>Framework / Platform</dt>
              <dd className={styles.item_text}>전자정부프레임워크, WebSquare, Nexacro 등 공공·금융 SI 플랫폼 기반 UI 개발</dd>
              <dt className={styles.item_tit}>SVN</dt>
              <dd className={styles.item_text}>형상관리 경험</dd>  
            </dl>
          </div>
          <div>
            <h4 className={styles.box_tit}>Core (공통 기반)</h4>
            <dl className={styles.box_list}>
              <dt className={styles.item_tit}>HTML / CSS / SCSS</dt>
              <dd className={styles.item_text}>시맨틱 마크업, 유지보수를 염두한 네이밍·계층 설계, SCSS 변수·믹스인·모듈 구조 설계, 레거시 전역 CSS 충돌 추적·정리</dd>
              <dt className={styles.item_tit}>JavaScript (ES6+)</dt>
              <dd className={styles.item_text}>DOM 조작부터 컴포넌트 이벤트 설계까지, jQuery·Grid·Chart 등 라이브러리 활용</dd>
              <dt className={styles.item_tit}>반응형웹 / 하이브리드웹앱 대응 / 웹, 앱 접근성</dt>
              <dd className={styles.item_text}>미디어쿼리 기반 반응형 설계, 모바일 웹뷰(하이브리드 앱) UI 대응, WA 및 MA(KWCAG 2.X) 인증 획득 프로세스 주도, 전자정부 웹사이트 품질관리 지침 준수</dd>
              <dt className={styles.item_tit}>Figma / GitLab, GitHub</dt>
              <dd className={styles.item_text}>UX/UI · 디자인 시스템 설계 (디자인 Token, Component 설계), 협업, 문서화</dd>
              <dt className={styles.item_tit}>KRDS</dt>
              <dd className={styles.item_text}>범정부 디자인 시스템 기준 UI 적용 및 검수</dd>
            </dl>
          </div>
          <div>
            <h4 className={styles.box_tit}>Modern</h4>
            <dl className={styles.box_list}>
              <dt className={styles.item_tit}>React + Vite</dt>
              <dd className={styles.item_text}>함수형 컴포넌트 기반 UI 설계, Props 계약·상태 관리 분리</dd>
              <dt className={styles.item_tit}>TypeScript</dt>
              <dd className={styles.item_text}>타입 기반 컴포넌트 작성</dd>
              <dt className={styles.item_tit}>Tailwind CSS</dt>
              <dd className={styles.item_text}>유틸리티 클래스 기반 UI 구현</dd>
              <dt className={styles.item_tit}>CSS(SCSS) Modules / <span className={styles.nowrap}>CSS-in-JS</span></dt>
              <dd className={styles.item_text}>컴포넌트 단위 스타일 격리(전역 오염 없는 구조), 토큰 설계</dd>
              <dt className={styles.item_tit}>Storybook</dt>
              <dd className={styles.item_text}>컴포넌트 명세·상태 UI 문서화, 개발자 협업용 UI 계약서로 활용</dd>
            </dl>
          </div>
          {/* AI Workflow — 기존 3개 박스(직접 하는 능력)를 넓히는 방식. 같은 형태의 4번째 박스 */}
          <div>
            <h4 className={styles.box_tit}>AI Workflow</h4>
            <dl className={styles.box_list}>
              <dt className={styles.item_tit}>Claude Code</dt>
              <dd className={styles.item_text}>Claude Code 중심 화면(html, jsx) 작성</dd>
              <dt className={styles.item_tit}>타 모델 교차검증</dt>
              <dd className={styles.item_text}>웹접근성·웹표준·반응형 교차 점검</dd>
              <dt className={styles.item_tit}>Figma MCP</dt>
              <dd className={styles.item_text}>디자인 → 코드, 코드 → Figma 양방향 작성</dd>
              <dt className={styles.item_tit}>Skill, MD, subAgent 작성</dt>
              <dd className={styles.item_text}>반복 업무 Skill 및 Agent, 프로젝트 규칙 MD, 개발자·AI 공용 UI 규칙</dd>
              <dt className={styles.item_tit}>생성 결과 검수</dt>
              <dd className={styles.item_text}>컴포넌트·사이즈·색상·CSS, 웹접근성 검수·보완</dd>
              <dt className={styles.item_tit}>AI 이미지 생성</dt>
              <dd className={styles.item_text}>화면 비주얼 이미지 제작</dd>
            </dl>
          </div>
        </div>
      </div>

    </section>
  )
}
export default Skills
