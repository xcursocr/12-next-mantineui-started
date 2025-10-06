import { Button } from "@mantine/core";
import { ColorSchemeToggle } from "../shared/ColorSchemeToggle";

export default function Navbar() {
  return (
    <div>
      <ColorSchemeToggle />
      <Button>Matine</Button>
    </div>
  );
}
