import { Container } from "@/components/container";
import { protectRoute } from "@/utils/protectRoute";

export default async function Dashboard() {
  await protectRoute();

  return (
    <Container>
      <h1>Página dashboard</h1>
    </Container>
  );
}
