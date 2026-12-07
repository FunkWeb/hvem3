import { PageLayout } from "./components/layout/pageLayout";

function App() {
  return(
    <PageLayout header={<p>Header</p>}>
      <p>Innhold</p>
    </PageLayout>
  );
}

export default App;