import { type GroupId, GROUPS } from "../../features/profiles/groups";
import styles from "./groupNavigation.module.css";

interface GroupNavigationProps {
    activeGroupId: GroupId;
    onGroupChange: (groupId: GroupId) => void;
}

export function GroupNavigation({
    activeGroupId,
    onGroupChange,
}: GroupNavigationProps) {
    return (
        <nav className={styles.nav} aria-label="Grupper">
            {GROUPS.map((group) => (
                <button type="button" key={group.id} aria-pressed={group.id === activeGroupId} onClick={() => onGroupChange(group.id)}>
                    {group.label}
                </button>
          ))}
        </nav>
    );
}