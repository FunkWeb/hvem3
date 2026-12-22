import { PageLayout } from "./components/layout/pageLayout";
import { ProfileGrid } from "./components/profileGrid/profileGrid";
import { useProfiles } from "./features/profiles/useProfiles";
import { Header } from "./components/header/header";
function App() {
  const { profiles } = useProfiles("aft");

  return(
    <PageLayout header={<Header heading="Aktive deltakere i AFT" />}>
      <ProfileGrid profiles={profiles}/>
    </PageLayout>
  );
}

export default App;