import styles from "./header.module.css";
import logo from "../../assets/images/log_fw_blaa_gul_hvit.png";

type HeaderProps = {
  heading: string;
};

export function Header({ heading }: HeaderProps) {
  return (
    <div className={styles.header}>
        <img src={logo} alt="Funkweb logo" className={styles.logo} />
      <h1>{heading}</h1>
    </div>
  );
}