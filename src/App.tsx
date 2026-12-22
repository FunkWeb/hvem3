import { PageLayout } from "./components/layout/pageLayout";
import { ProfileGrid } from "./components/profileGrid/profileGrid";
import { useProfiles } from "./features/profiles/useProfiles";
import { VersionInfo } from "./components/versionInfo/versionInfo";

function App() {
  const { profiles } = useProfiles("aft");

  return(
    <PageLayout header={<p>Header</p>} footer={<VersionInfo/>}>
      <ProfileGrid profiles={profiles}/>
    </PageLayout>
  );
}

export default App;