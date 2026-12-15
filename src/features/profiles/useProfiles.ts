import { useEffect, useState } from "react";
import { getProfilesByGroup } from "./profileService";
import { GroupId } from "./groups";
import { Profile } from "./profileTypes";

//a comment :)
export function useProfiles(groupId: GroupId) {
    const [profiles, setProfiles] = useState<Profile[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        let ignore = false;
        setIsLoading(true);
        getProfilesByGroup(groupId).then((result) => {
            if (!ignore) {
                setProfiles(result);
                setIsLoading(false);
            }
        });
        return () => { ignore = true; };
    }, [groupId]);
    return { profiles, isLoading };
}