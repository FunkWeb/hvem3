import { APP_DATE, APP_VERSION } from "../../features/profiles/appInfo";

export function VersionInfo () {
    return (
        <p>Versjon: {APP_VERSION} ({APP_DATE})</p>
    );
}