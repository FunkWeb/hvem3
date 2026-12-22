import type { ReactNode } from "react";
import styles from "./header.module.css";
import logo from "../../assets/images/log_fw_blaa_gul_hvit.png";

type HeaderProps = {
  heading: string;
  children?: ReactNode;
};

export function Header({ heading, children }: HeaderProps) {
  return (
    <div className={styles.header}>
        <img src={logo} alt="Funkweb logo" className={styles.logo} />
      <h1>{heading}</h1>
      {children}
    </div>
  );
}