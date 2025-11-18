import { Badge, Button, Card, Group, Image, Text } from "@mantine/core";

export interface Props {
  id: number;
  title: string;
  img: string;
  description: string;
  price: string;
  tag: string[];
}

export default function CockTailCard({
  title,
  img,
  description,
  price,
  tag,
}: Props) {
  return (
    <Card shadow="sm" padding="lg" radius="md" withBorder>
      <Card.Section>
        <Image src={img} height={160} alt={title} fit="contain" />
      </Card.Section>

      <Group justify="space-between" mt="md" mb="xs">
        <Text fw={500}>{title}</Text>
        <Badge color="pink">${price}</Badge>
      </Group>

      <Text size="sm" c="dimmed">
        {description}
      </Text>

      <Group mt="sm">
        {tag.map((t) => (
          <Badge key={t} color="blue" variant="light">
            {t}
          </Badge>
        ))}
      </Group>

      <Group>
        <Button color="blue" mt="md" radius="md">
          Ver más
        </Button>
        <Button color="blue" mt="md" radius="md">
          Actualizar
        </Button>
      </Group>
    </Card>
  );
}
