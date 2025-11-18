import { Badge, Button, Card, Group, Image, Text } from "@mantine/core";
import { IconInfoCircle, IconHeart } from "@tabler/icons-react";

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

      <Text
        size="sm"
        c="dimmed"
        style={{
          overflow: "hidden",
          textOverflow: "ellipsis",
          display: "-webkit-box",
          WebkitLineClamp: 1,
          WebkitBoxOrient: "vertical",
        }}
      >
        {description}
      </Text>

      <Group mt="sm">
        {tag.map((t) => (
          <Badge key={t} color="blue" variant="light">
            {t}
          </Badge>
        ))}
      </Group>

      <Group mt="md" grow>
        <Button
          variant="light"
          fullWidth
          color="blue"
          radius="md"
          leftSection={<IconInfoCircle size={18} />}
          style={{ flex: 1 }}
        >
          Ver más
        </Button>

        <Button
          variant="light"
          fullWidth
          color="green"
          radius="md"
          style={{ flex: 1 }}
        >
          <IconHeart size={18} />
        </Button>
      </Group>
    </Card>
  );
}
