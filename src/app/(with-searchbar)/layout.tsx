import { ReactNode } from "react";
import Searchbar from "../../component/searchbar";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div>
      <div>임시 서치바</div>
      <Searchbar />
      {children}
    </div>
  );
}
