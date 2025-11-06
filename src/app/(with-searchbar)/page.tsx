import ClientComponent from "../../component/client-component";
import styles from "./page.module.css";
import ServerComponent from "../../component/server-component";

export default function Home() {
  // console.log("Home 컴포넌트 실행");

  const secretKey = "qwer123";

  return (
    <div className={styles.page}>
      인덱스 페이지
      <ClientComponent>
        <ServerComponent />
      </ClientComponent>
    </div>
  );
}

// children 으로 전달된 서버 컴포넌트는 클라이언트 컴포넌트로 변경하지 않는다.
// nextjs 작동원리 확인
