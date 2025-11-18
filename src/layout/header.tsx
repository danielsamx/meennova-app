import {
  Group,
  Text,
  ActionIcon,
  Image,
  useMantineColorScheme,
  Button,
} from "@mantine/core";
import { IconSun, IconMoon, IconPlus } from "@tabler/icons-react";
import { useMediaQuery } from "@mantine/hooks";

export default function Header() {
  const { colorScheme, toggleColorScheme } = useMantineColorScheme();
  const isDark = colorScheme === "dark";
  const isMobile = useMediaQuery("(max-width: 768px)");

  return (
    <Group h="100%" px="md" justify="space-between" align="center">
      <Group align="center" gap="xs">
        <Image
          src="/logo.webp"
          alt="QuiCket logo"
          w={40}
          h={40}
          style={{ display: "inline-block" }}
        />

        {!isMobile && (
          <Text fw={700} size="lg">
            CockTail
          </Text>
        )}
      </Group>

      <Group gap="xs" align="center">
        <ActionIcon
          onClick={toggleColorScheme}
          variant="light"
          size={isMobile ? "sm" : "lg"}
          aria-label="toggle theme"
        >
          {isDark ? <IconSun size={16} /> : <IconMoon size={16} />}
        </ActionIcon>
        <Button variant="light" size="sm" leftSection={<IconPlus size={16} />}>
          Nuevo coctél
        </Button>
      </Group>
    </Group>
  );
}
