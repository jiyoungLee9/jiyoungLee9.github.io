// portfolio/src/pages/AboutMe/AboutMe.jsx
import styles from './AboutMe.module.scss'
import Title from '../../components/Title/Title'

const AboutMe = () => {
  return (
    <section className={styles.main_about_me}>
      {/* Title 컴포넌트
          - label   : 타이틀 텍스트
          - className: AboutMe.module.scss 의 .heading 스타일 추가 적용
          - as      : h2 태그로 렌더링 (기본값이므로 생략 가능) */}
      <Title label="About Me" className={styles.heading} />

      <div className={styles.page_main_title}>
          <p className={styles.tit_strong}>어떤 환경의 소스든, 먼저 읽고 맞춰 설계합니다. 이제는 AI와 함께.</p>
          <p className={styles.tit_info}>
            20년 차 UI 웹 퍼블리셔로서 수많은 프로젝트의 중심에서 디자인과 개발을 잇는 역할을 해왔습니다. <br />
            JSP, jQuery 기반의 레거시부터 WebSquare, Nexacro 같은 플랫폼, React, TypeScript, Tailwind CSS의 모던 환경까지! <br />
            저는 기술을 고르기보다 <strong>주어진 소스의 구조를 먼저 읽고</strong> 그 위에 맞는 UI를 설계합니다. <br /><br />
            2026년부터는 AI를 실무에 도입해 UI 디자인, UX 설계, 퍼블리싱을 한 흐름으로 수행하는 <strong>UX 엔지니어</strong>(UIUX 디자인 ,  퍼블리싱)로 일하고 있습니다. <br />만드는 일은 AI에게 맡기되, <strong>무엇을 만들지 정하고 결과를 검수하는 일</strong>은 직접 합니다.
          </p>
      </div>

      <div className={styles.box_info}>
        <strong className={styles.tit}>Core Expertise & Transition</strong>
        <ol className={styles.list}>
          <li>
            <strong className={styles.item_tit}>1. 환경에 구애받지 않는 UI 설계</strong>
            <p className={styles.item_desc}>레거시와 모던을 가리지 않고, 기존 소스의 구조와 규칙을 먼저 파악한 뒤 그 환경에 맞는 방식으로 UI를 설계합니다.</p>
          </li>
          <li>
            <strong className={styles.item_tit}>2. 웹 접근성 & 시맨틱 마크업</strong>
            <p className={styles.item_desc}>단순한 구현을 넘어 보편적 사용자 경험을 위한 표준 준수를 원칙으로 합니다.</p>
          </li>
          <li>
            <strong className={styles.item_tit}>3. 유지보수 지향적 코드</strong>
            <p className={styles.item_desc}>"내 것이 아닌 코드는 없다"는 책임감으로, 동료 개발자가 활용하기 좋고 확장이 용이한 구조를 설계합니다.</p>
          </li>
          <li>
            <strong className={styles.item_tit}>4. AI 기반 UI 디자인 ,  UX 설계</strong>
            <p className={styles.item_desc}>Figma와 코드를 AI로 오가며 디자인부터 퍼블리싱까지 한 사람이 완성합니다. 기획에서 놓친 흐름은 직접 UX로 설계해 제안합니다.</p>
          </li>
        </ol>
      </div>
    </section>
  )
}
export default AboutMe
