// portfolio/src/pages/HowIWork/HowIWork.jsx
// How I Work — 레거시에서 하던 방식을 2026년부터 AI와 함께 일하는 방식으로 바꾼 과정 (2026-12-22 신설)
// 구성: 바뀐 방식 → AI 작업의 진화 3단계 → How I Work with AI(PDF 6p) → Skill & MD(PDF 7p) → Design2Code(2026.12 완료)
import styles from './HowIWork.module.scss'
import Title from '../../components/Title/Title'

// 1. 해 오던 방식 → 2026, AI와 함께
const SHIFTS = [
  { key: '읽기', before: '기존 소스의 구조와 실행 환경을 먼저 읽고 그 위에서 화면을 설계',
    after: '분석 Skill로 AS-IS 소스의 컴포넌트 존재 여부와 구동 방식을 먼저 정리하고, 그 결과 위에서 설계' },
  { key: '판단', before: '화면설계서와 기존 UI를 비교해 재사용 범위를 직접 판단',
    after: '재사용 · 확장 · 신규를 Skill로 일괄 분류하고, 결정은 개발자 · 설계자와 직접 확인' },
  { key: '전달', before: '퍼블리싱 가이드와 연동 가이드를 Html 및 문서로 전달',
    after: '개발자와 AI 코딩 도구가 함께 읽는 UI 규칙 MD로 같은 기준을 전달' },
  { key: '검수', before: '브라우저와 웹접근성 검수를 직접 수행',
    after: 'AI가 만든 결과를 직접 검수하고 타 모델로 교차검증. 최종 판단은 직접' },
]

// 2. AI 작업의 진화 3단계
const LEVELS = [
  { lv: 'Lv.1', title: 'AI로 만든다', en: 'Make with AI', project: '마이워터 고도화', period: '2026.07 – 09',
    desc: 'Figma MCP로 Claude Code와 Figma를 연결해 UI 디자인과 퍼블리싱을 혼자 수행했습니다. AI를 어디까지 맡길지 실무 안에서 처음 기준을 세웠습니다.' },
  { lv: 'Lv.2', title: 'AI가 같은 기준으로 일하게 한다', en: 'Standardize', project: 'CJ 신규 ITSM', period: '2026.10 – 11',
    desc: '매번 반복한 작업은 Skill로, 지켜야 할 규칙은 MD로 만들어 AI가 같은 기준으로 일하게 했습니다. 개발자와 AI 코딩 도구가 같은 UI 규칙을 읽습니다.' },
  { lv: 'Lv.3', title: '디자인 → 코드 과정을 설계한다', en: 'Design the Process', project: 'Design2Code 개인 프로젝트', period: '2026.12',
    desc: '디자인 시스템이 갖춰진 Figma에서 React 코드까지, 입력 전제 · 생성 규칙 · 검수 Agent · 변경 반영을 하나의 작업방식으로 설계하고, 업무 화면 5개에 적용했습니다.' },
]

// 3. How I Work with AI — PDF 6p
const STEPS = [
  { step: 'STEP 01', title: '범위 · 규칙 정의', en: 'Context Design',
    desc: '작업 범위와 규칙, 진행 루틴을 프로젝트 규칙 MD와 Skill로 먼저 정의합니다. AI에게 줄 맥락을 설계하는 단계입니다.' },
  { step: 'STEP 02', title: 'AI 생성', en: 'Generate',
    desc: '정의한 규칙과 Skill에 따라 Claude Code를 중심으로, Figma MCP와 함께 화면과 코드를 작성합니다.' },
  { step: 'STEP 03', title: '검수 및 보완', en: 'Review & Refine', badge: '가장 많은 시간을 쓰는 단계',
    desc: '생성된 컴포넌트와 사이즈·색상·CSS를 하나씩 확인합니다. 불필요한 것은 덜어 내고, 빠진 것은 채우며, UX와 웹접근성 기준으로 다시 판단합니다. AI의 판단을 그대로 받아들이지 않고 브라우저에서 직접 확인해, 책임질 수 있는 결과물만 반영합니다.' },
  { step: 'STEP 04', title: '배포 · 책임', en: 'Ship & Own',
    desc: '최종 소스는 타 모델로 웹접근성·웹표준을 교차검증한 뒤 배포하고, 결과물의 책임까지 직접 집니다.' },
]

// 4. Skill & MD — PDF 7p
const SETUP_COLS = [
  { no: '01', en: 'Analyze', kr: '분석', items: [
    { tit: '기존 소스 분석', pj: 'CJ · 마이워터', desc: 'AS-IS 소스에서 UI 컴포넌트 존재 여부와 실제 구동 방식(라이브러리, JS 선언 방식) 확인' },
    { tit: '컴포넌트 재사용 판단', pj: 'CJ · 마이워터', key: true, desc: '화면설계서 · 현업 화면을 내가 만든 컴포넌트와 비교해 재사용 · 확장 · 신규로 일괄 분류. 결과는 개발자 · 설계자와 직접 확인해 결정' },
  ] },
  { no: '02', en: 'Plan', kr: '설계', items: [
    { tit: '목업 데이터 · Props 설계', pj: 'CJ', key: true, desc: '화면설계서를 읽고 목업 데이터와 임시 props를 설계해, 개발 연동 전에 화면 완성' },
    { tit: '누락 화면 도출', pj: '마이워터', desc: '구분 · 단계에 따라 디자인 · 퍼블리싱이 더 필요한 화면을 데이터 기준으로 정리' },
    { tit: 'UI WBS · 일정', pj: 'CJ · 마이워터', desc: 'UI 진행용 WBS task 설정, 난이도별 일정 정리' },
  ] },
  { no: '03', en: 'Review', kr: '검수 · 인수', items: [
    { tit: '브라우저 검토 요청', pj: '공통', desc: '소스 작성 후 브라우저에서 확인할 항목과 요청 형식을 정해 검토' },
    { tit: '개발자 인수 노트', pj: '공통', key: true, desc: '개발자 연동에 필요한 내용을 인수 노트로 생성' },
    { tit: '최종 점검', pj: '타 모델', desc: '웹접근성 · 웹표준 · UX 사용성 교차검증' },
  ] },
  { no: '04', en: 'Operate', kr: '운영 · 학습', items: [
    { tit: '작업 시작 공지', pj: '공통', desc: '작업 시작 시 이어서 할 일과 공지 안내' },
    { tit: '작업로그 · 마감 체크리스트', pj: '공통', desc: '업무 작업로그 작성, 마감 전 점검 항목 확인' },
    { tit: '학습 루틴', pj: 'React 개인', desc: 'Gemini로 받은 task 일정 정리, Storybook 변환, 일일 학습 일지' },
  ] },
]

// 5. Design2Code — 단계별 흐름 (공개 저장소 react_DesignToCode 기준)
const PIPELINE = [
  { no: '01', en: 'Extract', kr: '추출', desc: 'Figma MCP로 디자인을 읽습니다. 추출 품질은 Figma 준비(변수 · variant · 이름)로 확보' },
  { no: '02', en: 'Generate', kr: '생성', key: true, desc: 'MCP 결과는 참고 코드. 코드 규칙 MD로 프로젝트 기준의 코드로 변환' },
  { no: '03', en: 'Review', kr: '검수', desc: '자동 검사 → 리뷰 Agent 1차 검수 → 사람이 최종 확인' },
  { no: '04', en: 'Document', kr: '문서', desc: '코드로 옮길 때의 판단(태그 · aria · 클릭 영역)과 개발자 전달 가이드' },
  { no: '05', en: 'Sync', kr: '변경 반영', key: true, desc: 'Figma가 바뀌면 다시 만들지 않고, 바뀐 부분만 코드에 반영' },
]

// 5. Design2Code — 고민한 지점과 설계한 답
const DECISIONS = [
  { q: '코드 품질은 어디서 정해지는가', a: '입력에서 정해진다',
    desc: '변수 · 컴포넌트 variant(= props) · 코드와 대응하는 이름 · focus 상태를 갖춘 Figma를 전제로 두었습니다. 변수에는 코드 이름을 지정해, AI가 읽는 결과에 디자인 토큰 이름이 그대로 나오게 했습니다.' },
  { q: 'Figma MCP가 있으면 끝인가', a: 'MCP는 추출만 대신한다',
    desc: 'MCP가 주는 코드는 참고 코드입니다. SCSS · BEM · 디자인 토큰 · PC 기준 반응형 · 클릭 영역 44px 같은 프로젝트 기준을 코드 규칙 MD로 정의해 변환합니다. 전용 Skill은 미리 만들지 않고, 같은 보정이 세 번 반복될 때 만듭니다.' },
  { q: '기준이 여러 벌이면', a: '원본은 Figma 하나',
    desc: '디자인 시스템 사본 및 중복되는 기준 문서는 만들지 않습니다. 값은 Figma와 코드 토큰 파일에 두고, 코드로 옮길 때 필요한 판단만 디자인 명세에 남깁니다.' },
  { q: 'Figma가 바뀌면', a: '다시 생성하지 않고, 바뀐 부분만', key: true,
    desc: '다시 생성하면 검증을 마친 접근성 속성과 동작이 덮어써집니다. 값은 토큰 파일 한 곳에 두고, 변수 · variant 이름은 코드와의 약속으로 다룹니다. 이름 변경 · 삭제처럼 영향이 큰 변경은 사용처를 먼저 확인하고 결정한 뒤 반영합니다.' },
  { q: '검수는 누가 하는가', a: '1차는 Agent, 최종은 사람',
    desc: '웹표준 · 웹접근성(KWCAG 2.2) · 반응형 리뷰 Agent는 읽기 전용으로 보고만 합니다. 검사 기준은 특정 도구에 묶이지 않은 공용 MD로 두었습니다. 타 모델 교차검증은 같은 기준으로 요청할 수 있게 준비했고, 아직 실행하지 않았습니다.' },
]

// 5. Design2Code — 결과 (공개 저장소 README의 측정값만 사용)
const DONE = [
  '업무 화면 5개와 통합검색',
  '공통 컴포넌트와 UI 가이드 화면',
  '규칙 MD · Skill · 리뷰 Agent 3종',
  'KWCAG 2.2 기준 자체 점검',
  'Figma 변경 반영 시연',
]
const RESULTS = [
  '자동 테스트 474건 통과 (Chromium 기준)',
  '화면 · 컴포넌트 리뷰 16회: 치명 0, 중요 5 (4건 수정, 1건 예외 결정)',
  'Figma 색 변수 1개 변경 → 코드 파일 1개, 한 줄 수정',
]
const REMAINING = [
  '타 모델 교차검증 (기준 마련, 미실행)',
  '다른 프로젝트에 적용해 확인',
]
// 5. Design2Code — 결과물 링크 (주소는 PC · 태블릿에서만 표시)
const D2C_LINKS = [
  { label: '데모은행 화면 바로가기', url: 'https://jylee9-demobank-d2c.netlify.app/' },
  { label: 'UI 가이드 바로가기', url: 'https://jylee9-demobank-d2c.netlify.app/guide' },
  { label: 'GitHub 저장소 바로가기', url: 'https://github.com/jiyoungLee9/react_DesignToCode' },
  { label: 'Figma 디자인 바로가기 (보기 전용)', url: 'https://www.figma.com/design/7p2vidoeEYnWVp7t9ZNubU/DEMO-design-public-?node-id=0-1' },
]

const HowIWork = () => {
  return (
    <section className={styles.main_how_i_work}>
      <Title label="How I Work" className={styles.heading} />

      <div className={styles.page_main_title}>
        <p className={styles.tit_strong}>일하는 기준은 그대로, 방식은 2026년부터 AI와 함께 바뀌었습니다.</p>
        <p className={styles.tit_info}>
          레거시에서 몸에 익힌 순서 — <strong>소스를 먼저 읽고, 규칙을 정하고, 직접 검수하는 일</strong> — 를 AI가 같은 기준으로 반복하도록 옮겼습니다. <br />
          만드는 속도는 AI로 높이고, 가장 많은 시간은 검수에 씁니다.
        </p>
      </div>

      {/* 1. 바뀐 방식 */}
      <div className={styles.block}>
        <h3 className={styles.tit}>From Legacy, With AI</h3>
        <p className={styles.tit_desc}>해 오던 일의 순서는 그대로 두고, 반복되는 부분을 AI가 같은 기준으로 하도록 바꿨습니다.</p>
        <ol className={styles.shift}>
          {SHIFTS.map(({ key, before, after }) => (
            <li key={key} className={styles.shift_item}>
              <strong className={styles.shift_key}>{key}</strong>
              <div className={styles.shift_before}>
                <span className={styles.shift_label}>기존까지 진행 방식</span>
                <p>{before}</p>
              </div>
              <span className={styles.shift_arrow} aria-hidden="true">→</span>
              <div className={styles.shift_after}>
                <span className={styles.shift_label}>2026, AI와 함께</span>
                <p>{after}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      {/* 2. AI 작업의 진화 */}
      <div className={styles.block}>
        <h3 className={styles.tit}>AI Evolution</h3>
        <p className={styles.tit_desc}>AI를 쓰는 방식은 도구에서 기준으로, 기준에서 과정 설계로 넓어졌습니다.</p>
        <ol className={styles.levels}>
          {LEVELS.map(({ lv, title, en, project, period, desc }) => (
            <li key={lv} className={styles.level}>
              <span className={styles.level_no}>{lv} · {en}</span>
              <h4 className={styles.level_tit}>{title}</h4>
              <p className={styles.level_pj}>{project} <span>{period}</span></p>
              <p className={styles.level_desc}>{desc}</p>
            </li>
          ))}
        </ol>
      </div>

      {/* 3. How I Work with AI — PDF 6p */}
      <div className={styles.block}>
        <h3 className={styles.tit}>How I Work with AI</h3>
        <p className={styles.tit_desc}>도구가 커져도, 책임의 주인은 바뀌지 않습니다.</p>
        <ol className={styles.flow}>
          {STEPS.map(({ step, title, en, desc, badge }) => (
            <li key={step} className={styles.flow_item}>
              <span className={styles.flow_step}>{step}</span>
              <h4 className={styles.flow_tit}>{title}<small>{en}</small></h4>
              <p className={styles.flow_desc}>{desc}</p>
              {badge && <span className={styles.flow_badge}>{badge}</span>}
            </li>
          ))}
        </ol>
        <dl className={styles.flow_tools}>
          <div>
            <dt>Tools</dt>
            <dd>Claude Code(중심) · Figma MCP · ChatGPT · Gemini · 타 모델 교차검증</dd>
          </div>
          <div>
            <dt>Output</dt>
            <dd>Skill · 규칙 MD · 디자인 토큰 · 목업 화면 · 연동 가이드</dd>
          </div>
        </dl>
      </div>

      {/* 4. Skill & MD — PDF 7p */}
      <div className={styles.block}>
        <h3 className={styles.tit}>Skill &amp; MD</h3>
        <p className={styles.tit_desc}>
          반복되는 일은 Skill로, 지켜야 할 규칙은 MD로 직접 작성했습니다. <br />
          CJ ITSM · 마이워터 · React 개인 프로젝트에서 매번 반복한 작업을 Skill로 만들어, AI가 같은 기준으로 일하게 했습니다.
        </p>
        <div className={styles.setup_md}>
          <h4 className={styles.setup_md_tit}>Project Rules · MD</h4>
          <ul>
            <li><strong>강제 규칙</strong>커밋 · push 금지 등 AI가 넘지 않을 선</li>
            <li><strong>UI 규칙 MD</strong>개발자와 AI 코딩 도구가 함께 쓰는 UI 작업 규칙</li>
          </ul>
        </div>
        <div className={styles.setup_cols}>
          {SETUP_COLS.map(({ no, en, kr, items }) => (
            <div key={no} className={styles.setup_col}>
              <h4 className={styles.setup_col_tit}>{no} {en}<small>{kr}</small></h4>
              <dl>
                {items.map(({ tit, pj, key, desc }) => (
                  <div key={tit} className={styles.setup_item}>
                    <dt className={key ? styles.is_key : undefined}>
                      <span>{tit}{key && <em>핵심</em>}</span>
                      <span className={styles.setup_pj}>{pj}</span>
                    </dt>
                    <dd>{desc}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
        <p className={styles.principle}>
          <span className={styles.principle_lb}>Principle</span>
          <span>
            Skill의 결과는 그대로 쓰지 않습니다.
            <strong>판단이 필요한 지점은 개발자 · 설계자와 직접 확인하고, 브라우저에서 검수한 뒤 반영합니다.</strong>
          </span>
        </p>
      </div>

      {/* 5. Design2Code — 개인 프로젝트 (2026.12 완료) */}
      <div className={styles.block}>
        <h3 className={styles.tit}>Design2Code</h3>
        <div className={styles.d2c_head}>
          <h4 className={styles.d2c_tit}>AI 기반 디자인-코드 자동 변환 (Design to Code)</h4>
          <span className={styles.status_badge}>개인 프로젝트</span>
        </div>
        <p className={styles.d2c_lead}>결과물보다 먼저, 디자인이 매번 같은 품질의 코드가 되는 과정을 설계했습니다.</p>
        <p className={styles.tit_desc}>
          디자인 시스템이 갖춰진 Figma를 AI로 React 코드화하는 작업방식을 Skill · 규칙 MD · Agent로 정립한 개인 프로젝트입니다. <br />
          Claude Code를 중심으로 업무 화면 5개와 통합검색을 구현했습니다.
        </p>

        <h5 className={styles.sub_tit}>Pipeline</h5>
        <ol className={styles.pipe}>
          {PIPELINE.map(({ no, en, kr, desc, key }) => (
            <li key={no} className={`${styles.pipe_item} ${key ? styles.is_key : ''}`.trim()}>
              <span className={styles.pipe_no}>{no} {en}</span>
              <strong className={styles.pipe_tit}>{kr}</strong>
              <p className={styles.pipe_desc}>{desc}</p>
            </li>
          ))}
        </ol>

        <h5 className={styles.sub_tit}>고민한 지점과 설계한 답</h5>
        <ol className={styles.decisions}>
          {DECISIONS.map(({ q, a, desc, key }, index) => (
            <li key={q} className={`${styles.decision} ${key ? styles.is_key : ''}`.trim()}>
              <p className={styles.decision_q}>
                <span className={styles.decision_no}>Q{index + 1}</span>
                {q}
              </p>
              <div className={styles.decision_a}>
                <strong>{a}{key && <em>가장 중요하게 본 지점</em>}</strong>
                <p>{desc}</p>
              </div>
            </li>
          ))}
        </ol>

        <h5 className={styles.sub_tit}>Result</h5>
        <div className={styles.progress}>
          <div className={styles.progress_col}>
            <h6 className={styles.progress_tit}>완료한 것</h6>
            <ul>{DONE.map(item => <li key={item}>{item}</li>)}</ul>
          </div>
          <div className={styles.progress_col}>
            <h6 className={styles.progress_tit}>측정한 결과</h6>
            <ul>{RESULTS.map(item => <li key={item}>{item}</li>)}</ul>
          </div>
          <div className={styles.progress_col}>
            <h6 className={styles.progress_tit}>남겨 둔 것</h6>
            <ul>{REMAINING.map(item => <li key={item}>{item}</li>)}</ul>
          </div>
        </div>
        <ul className={styles.d2c_links}>
          {D2C_LINKS.map(({ label, url }) => (
            <li key={url}>
              - <a className={styles.link} href={url} target='_blank' title="새창">{label}</a>
              <span className={styles.link_url} aria-hidden="true">{url}</span>
            </li>
          ))}
        </ul>

        <p className={styles.principle}>
          <span className={styles.principle_lb}>Principle</span>
          <span>
            AI가 만들고, 규칙 MD가 기준을 지킵니다.
            <strong>판단이 필요한 지점은 사람이 직접 결정합니다.</strong>
          </span>
        </p>
      </div>
    </section>
  )
}

export default HowIWork
