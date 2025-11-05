"use client";

import { ReactNode } from "react";

//import ServerComponent from "./server-component";

export default function ClientComponent({ children }: { children: ReactNode }) {
  console.log("ClientComponent 실행");
  return <div>{children}</div>;
  //<ServerComponent />;
}

// children 으로 전달된 서버 컴포넌트는 클라이언트 컴포넌트로 변경하지 않는다.
