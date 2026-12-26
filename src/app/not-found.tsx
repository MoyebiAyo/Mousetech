import ButtonLink from "@/components/ui/Button";
import PageHeader from "@/components/ui/PageHeader";

export default function NotFound() {
  return (
    <PageHeader title="Wrong click" intro="We can't find that page. The link may be old or mistyped. These will get you back on track.">
      <ButtonLink href="/">Go to the home page</ButtonLink>
      <ButtonLink href="/search" variant="secondary">
        Search the site
      </ButtonLink>
    </PageHeader>
  );
}
