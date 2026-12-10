import type { Profile } from "../../features/profiles/profileTypes";
import { ProfileCard } from "../profileCard/profileCard";
import styles from "./profileGrid.module.css";

type ProfileGridProps = {
profiles: Profile[];
};

export function ProfileGrid({ profiles }: ProfileGridProps) {
return (
    <ul className={styles.profileGrid}>
    {profiles.map((profile) => (
        <li key={profile.id}>
            <ProfileCard name={profile.name}
             jobTitle={profile.jobTitle}
            photo={profile.photo} />
        </li>
    ))}
    </ul>
    );
}
