import { PageLayout } from "./components/layout/pageLayout";
import { ProfileGrid } from "./components/profileGrid/profileGrid";
import { useProfiles } from "./features/profiles/useProfiles";

function App() {
  const { profiles } = useProfiles("aft");

  return(
    <PageLayout header={<p>Header</p>}>
      <ProfileGrid profiles={profiles}/>
    </PageLayout>
  );
}

export default App;