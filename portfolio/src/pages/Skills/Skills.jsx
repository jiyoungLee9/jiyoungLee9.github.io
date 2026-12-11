// portfolio/src/pages/Skills/Skills.jsx
import styles from './Skills.module.scss'
import Title from '../../components/Title/Title'

const Skills = () => {
  return (
    <section className={styles.main_skills}>
      <Title label="Skills & Expertise" className={styles.heading} />

      <div className={styles.page_main_title}>
          <p className={styles.tit_strong}>어떤 환경에서도 UI의 완성도와 구조를 함께 책임집니다.</p>
          <p className={styles.tit_info}>AI가 없어도 직접 완성하고, AI가 있으면 더 넓은 범위를 같은 기준으로 완성합니다.</p>
      </div>

      <div className={styles.skills_box}>
        <div>
          <h4 className={styles.box_tit}>Legacy</h4>
          <dl className={styles.box_list}>
            <dt className={styles.item_tit}>jQuery / DOM API</dt>
            <dd className={styles.item_text}>레거시 코드 해석, 수정</dd>
            <dt className={styles.item_tit}>JSP / JSTL 환경</dt>
            <dd className={styles.item_text}>서버 렌더링 퍼블리싱</dd>
            <dt className={styles.item_tit}>Framework / Platform</dt>
            <dd className={styles.item_text}>전자정부프레임워크, WebSquare, Nexacro</dd>
            <dt className={styles.item_tit}>SVN</dt>
            <dd className={styles.item_text}>형상관리 경험</dd>  
          </dl>
        </div>
        <div>
          <h4 className={styles.box_tit}>공통 기반</h4>
          <dl className={styles.box_list}>
            <dt className={styles.item_tit}>HTML / CSS / SCSS</dt>
            <dd className={styles.item_text}>시멘틱마크업, 모듈설계</dd>
            <dt className={styles.item_tit}>JavaScript (ES6+)</dt>
            <dd className={styles.item_text}>DOM, 이벤트 설계</dd>
            <dt className={styles.item_tit}>반응형웹 / 웹, 앱 접근성</dt>
            <dd className={styles.item_text}>WA, MA인증 진행 및 획득</dd>
            <dt className={styles.item_tit}>Figma / GitHub / Jira</dt>
            <dd className={styles.item_text}>UI 디자인 · 디자인 시스템 설계, 협업, 문서화</dd>
            <dt className={styles.item_tit}>하이브리드웹앱 대응</dt>
            <dd className={styles.item_text}>웹뷰, 모바일 UI대응</dd>
            <dt className={styles.item_tit}>KRDS</dt>
            <dd className={styles.item_text}>범정부 디자인 시스템 기준 UI 적용</dd>
          </dl>
        </div>
        <div>
          <h4 className={styles.box_tit}>Modern</h4>
          <dl className={styles.box_list}>
            <dt className={styles.item_tit}>React + Vite</dt>
            <dd className={styles.item_text}>컴포넌트설계, Props 설계</dd>
            <dt className={styles.item_tit}>TypeScript</dt>
            <dd className={styles.item_text}>타입 기반 컴포넌트 작성</dd>
            <dt className={styles.item_tit}>Tailwind CSS</dt>
            <dd className={styles.item_text}>유틸리티 클래스 기반 UI 구현</dd>
            <dt className={styles.item_tit}>CSS / SCSS Modules</dt>
            <dd className={styles.item_text}>스타일격리, 토큰설계</dd>
            <dt className={styles.item_tit}>Storybook</dt>
            <dd className={styles.item_text}>컴포넌트 문서, 상태 UI 설계</dd>
            <dt className={styles.item_tit}>GitHub Actions</dt>
            <dd className={styles.item_text}>자동배포 Pages</dd>
          </dl>
        </div>
        {/* AI Workflow — 기존 3개 박스(직접 하는 능력)를 넓히는 방식. 같은 형태의 4번째 박스 */}
        <div>
          <h4 className={styles.box_tit}>AI Workflow</h4>
          <dl className={styles.box_list}>
            <dt className={styles.item_tit}>Claude Code / Codex</dt>
            <dd className={styles.item_text}>화면(html, jsx) 작성 / 웹접근성·웹표준 교차 점검</dd>
            <dt className={styles.item_tit}>Figma MCP</dt>
            <dd className={styles.item_text}>디자인 → 코드, 코드 → Figma 양방향 작성</dd>
            <dt className={styles.item_tit}>Skill · MD 작성</dt>
            <dd className={styles.item_text}>반복 업무 Skill, 프로젝트 규칙 MD, 개발자·AI 공용 UI 규칙</dd>
            <dt className={styles.item_tit}>생성 결과 검수</dt>
            <dd className={styles.item_text}>컴포넌트·사이즈·색상·CSS, 웹접근성 검수·보완</dd>
            <dt className={styles.item_tit}>AI 이미지 생성</dt>
            <dd className={styles.item_text}>화면 비주얼 이미지 제작</dd>
          </dl>
        </div>
      </div>

      <div className={styles.skills_description}>
        <h4 className={styles.tit}>Core</h4>
        <div className={styles.list}>
          <dl className={styles.item}>
            <dt className={styles.item_tit}>1. HTML5 / CSS3</dt>
            <dd className={styles.item_desc}>시맨틱 마크업과 구조적 설계 기준으로 작성. 유지보수를 전제한 네이밍·계층 설계</dd>
            <dt className={styles.item_tit}>2. SCSS</dt>
            <dd className={styles.item_desc}>변수·믹스인·모듈 구조를 직접 설계. 레거시 전역 CSS 충돌 추적 및 정리 경험</dd>
            <dt className={styles.item_tit}>3. JavaScript (ES6+)</dt>
            <dd className={styles.item_desc}>DOM 조작부터 컴포넌트 이벤트 설계까지. jQuery, Grid, Chart 등 Library 활용 가능</dd>
            <dt className={styles.item_tit}>4. 반응형 웹</dt>
            <dd className={styles.item_desc}>미디어쿼리 기반 설계. 모바일 웹뷰(하이브리드 앱) 대응 경험 포함</dd>
            <dt className={styles.item_tit}>5. 웹 접근성</dt>
            <dd className={styles.item_desc}>
              WCAG 기준 준수 및 웹접근성 인증마크(WA, MA인증) 획득 프로세스 주도 경험<br />
              KWCAG 2.X 기준 준수 (행안부), KRDS 가이드라인 준수 (행안부), 전자정부 웹사이트 품질관리 지침 준수 (행안부)
            </dd>
          </dl>
        </div>

        <h4 className={styles.tit}>Modern</h4>
        <div className={styles.list}>
          <dl className={styles.item}>
            <dt className={styles.item_tit}>1. React + Vite</dt>
            <dd className={styles.item_desc}>함수형 컴포넌트 기반 UI 설계. Props 계약·상태 관리 분리 원칙 준수</dd>
            <dt className={styles.item_tit}>2. SCSS Modules</dt>
            <dd className={styles.item_desc}>컴포넌트 단위 스타일 격리. 전역 오염 없는 구조 설계</dd>
            <dt className={styles.item_tit}>3. Storybook</dt>
            <dd className={styles.item_desc}>컴포넌트 명세·인터랙션 문서화. 개발자 협업을 위한 UI 계약서로 활용</dd>
          </dl>
        </div>


        <h4 className={styles.tit}>AI</h4>
        <div className={styles.list}>
          <dl className={styles.item}>
            <dt className={styles.item_tit}>1. 범위·규칙 정의</dt>
            <dd className={styles.item_desc}>작업 범위와 규칙, 진행 루틴을 프로젝트 규칙 MD와 Skill로 먼저 정의. AI에게 줄 맥락을 설계하는 단계</dd>
            <dt className={styles.item_tit}>2. AI 생성</dt>
            <dd className={styles.item_desc}>정의한 규칙과 Skill에 따라 Claude Code, Figma MCP로 화면과 코드를 작성</dd>
            <dt className={styles.item_tit}>3. 검수 및 보완</dt>
            <dd className={styles.item_desc}>가장 많은 시간을 쓰는 단계. 생성된 컴포넌트와 사이즈·색상·CSS를 하나씩 확인하고, 불필요한 것은 덜어 내고 빠진 것은 채우며, UX와 웹접근성 기준으로 다시 판단</dd>
            <dt className={styles.item_tit}>4. 배포</dt>
            <dd className={styles.item_desc}>최종 소스는 Codex로 웹접근성·웹표준을 한 번 더 점검한 뒤 배포하고, 결과물의 책임까지 직접 집니다</dd>
          </dl>
        </div>

        <h4 className={styles.tit}>Skill &amp; MD</h4>
        <p className={styles.tit_desc}>CJ ITSM · 마이워터 · React 개인 프로젝트에서 매번 반복한 작업은 Skill로, 지켜야 할 규칙은 MD로 직접 작성했습니다.</p>
        <div className={styles.list}>
          <dl className={styles.item}>
            <dt className={styles.item_tit}>1. 분석 Skill</dt>
            <dd className={styles.item_desc}>
              기존 소스 분석 — AS-IS 소스의 UI 컴포넌트 존재 여부와 실제 구동 방식(라이브러리, JS 선언 방식) 확인<br />
              컴포넌트 재사용 판단 — 화면설계서·현업 화면을 기존 컴포넌트와 비교해 재사용·확장·신규로 일괄 분류하고, 결과는 개발자·설계자와 직접 확인해 결정 (CJ ITSM · 마이워터)
            </dd>
            <dt className={styles.item_tit}>2. 설계 Skill</dt>
            <dd className={styles.item_desc}>
              목업 데이터·Props 설계 — 화면설계서를 읽고 목업 데이터와 임시 props를 설계해 개발 연동 전에 화면 완성 (CJ ITSM)<br />
              누락 화면 도출 — 구분·단계에 따라 디자인·퍼블리싱이 더 필요한 화면을 데이터 기준으로 정리 (마이워터)<br />
              UI WBS·일정 — UI 진행용 WBS task 설정, 난이도별 일정 정리
            </dd>
            <dt className={styles.item_tit}>3. 검수 · 인수 Skill</dt>
            <dd className={styles.item_desc}>브라우저 검토 요청 형식, 개발자 연동용 인수 노트 생성, 최종 소스의 웹접근성·웹표준·UX 사용성 교차 점검(Codex)</dd>
            <dt className={styles.item_tit}>4. 운영 · 학습 Skill</dt>
            <dd className={styles.item_desc}>작업 시작 공지, 업무 작업로그, 마감 체크리스트 / React 학습 task 일정 정리, Storybook 변환, 일일 학습 일지 (개인 프로젝트)</dd>
            <dt className={styles.item_tit}>5. 프로젝트 규칙 MD</dt>
            <dd className={styles.item_desc}>커밋·push 금지 등 AI가 넘지 않을 강제 규칙, 개발자와 AI 코딩 도구가 함께 쓰는 UI 작업 규칙</dd>
          </dl>
        </div>
        <p className={styles.principle}>
          Skill의 결과는 그대로 쓰지 않습니다.
          <strong>판단이 필요한 지점은 개발자 · 설계자와 직접 확인하고, 브라우저에서 검수한 뒤 반영합니다.</strong>
        </p>


        <h4 className={styles.tit}>Legacy</h4>
        <div className={styles.list}>
          <dl className={styles.item}>
            <dt className={styles.item_tit}>1. jQuery / DOM API</dt>
            <dd className={styles.item_desc}>레거시 코드의 의도를 파악하고 영향 범위를 최소화하며 수정한 경험 다수</dd>
            <dt className={styles.item_tit}>2. JSP / JSTL 환경 대응</dt>
            <dd className={styles.item_desc}>서버 렌더링 기반 프로젝트에서 퍼블리싱 구조 설계 및 유지보수</dd>
            <dt className={styles.item_tit}>3. Framework / Platform</dt>
            <dd className={styles.item_desc}>전자정부프레임워크 및 WebSquare, Nexacro 등 공공·금융 SI 환경의 플랫폼 기반 UI 개발 경험 다수</dd>
          </dl>
        </div>

      </div>

    </section>
  )
}
export default Skills
