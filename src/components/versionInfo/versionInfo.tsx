import { APP_DATE, APP_VERSION } from "../../features/profiles/appInfo";
import styles from "./versionInfo.module.css";

export function VersionInfo () {
    return (
        <p className={styles.versionInfo}>Versjon: {APP_VERSION} ({APP_DATE})</p>
    );
}