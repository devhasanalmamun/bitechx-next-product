import FormInput from "@/components/form/form-input";
import { Button } from "@/components/ui/button";
import Heading from "@/components/ui/heading";
import HeroSection from "@/partials/homepage/hero-section";

export default function Home() {
  return (
    <div>
      <HeroSection />

      <Heading variant="h2">Sub Title</Heading>
      <Button variant="secondary">Submit</Button>

      <form>
        <FormInput label="Email" type="email" required />
        <FormInput label="Password" type="password" required />
      </form>
    </div>
  );
}
