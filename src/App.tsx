import { useState } from "react";
import { PageLayout } from "./components/layout/pageLayout";
import { ProfileGrid } from "./components/profileGrid/profileGrid";
import { useProfiles } from "./features/profiles/useProfiles";
import { Header } from "./components/header/header";
import { VersionInfo } from "./components/versionInfo/versionInfo";
import { GROUPS, type GroupId } from "./features/profiles/groups";
import { GroupNavigation } from "./components/groupNavigation/groupNavigation";
import { StatusAnnouncer } from "./components/statusAnnouncer/statusAnnouncer";

function App() {
  const [activeGroupId, setActiveGroupId] = useState<GroupId>("aft");
  const activeGroup = GROUPS.find((group) => group.id === activeGroupId) ?? GROUPS[0];
  const { profiles, isLoading } = useProfiles(activeGroupId);
  const personWord = profiles.length === 1 ? "person" : "personer";
 
  const statusMessage = isLoading
  ? ""
  : `Viser ${activeGroup.heading}, ${profiles.length} ${personWord}`;
  return(
    <PageLayout
      header={
        <Header heading={activeGroup.heading}>
          <GroupNavigation activeGroupId={activeGroupId} onGroupChange={setActiveGroupId}/>
        </Header>
      }
      footer={<VersionInfo/>}>
        <StatusAnnouncer message={statusMessage} />
      <ProfileGrid profiles={profiles}/>
    </PageLayout>
  );
}

export default App;