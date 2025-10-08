import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface ProductCardProps {
  title: string;
  description: string;
  category: string;
  price: number;
  brand: string;
  thumbnail: string;
}

export const ProductCard = ({
  title,
  description,
  category,
  price,
  brand,
  thumbnail,
}: ProductCardProps) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{category}</CardDescription>
        <CardDescription>{brand}</CardDescription>
      </CardHeader>
      <CardContent>
        <p>{description}</p>
        <img src={thumbnail} />
      </CardContent>
    </Card>
  );
};
