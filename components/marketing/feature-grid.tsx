import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { marketingFeatures } from "@/config/site";

export function FeatureGrid() {
  return (
    <section className="grid gap-6 md:grid-cols-3">
      {marketingFeatures.map((feature) => (
        <Card key={feature.title}>
          <CardHeader>
            <CardTitle>{feature.title}</CardTitle>
            <CardDescription>{feature.description}</CardDescription>
          </CardHeader>
          <CardContent />
        </Card>
      ))}
    </section>
  );
}
