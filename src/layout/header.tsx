import {
  Group,
  Text,
  ActionIcon,
  Image,
  useMantineColorScheme,
  Button,
  TextInput,
} from "@mantine/core";
import { IconSun, IconMoon, IconPlus, IconSearch } from "@tabler/icons-react";
import { useDisclosure, useMediaQuery } from "@mantine/hooks";
import OwnModal from "../components/modals/modal";
import { CreateCocktail } from "../components/cocktail/cocktail-create";

export default function Header() {
  const [opened, { open, close }] = useDisclosure(false);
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
        <TextInput
          placeholder="Buscar..."
          size="sm"
          rightSection={<IconSearch size={14} />}
        />
        <Button
          variant="light"
          size="sm"
          leftSection={<IconPlus size={16} />}
          onClick={open}
        >
          Nuevo coctél
        </Button>
        <ActionIcon
          onClick={toggleColorScheme}
          variant="light"
          size={isMobile ? "sm" : "lg"}
          aria-label="toggle theme"
        >
          {isDark ? <IconSun size={16} /> : <IconMoon size={16} />}
        </ActionIcon>
      </Group>
      <OwnModal
        title="Nuevo coctél"
        opened={opened}
        onClose={close}
        children={<CreateCocktail />}
      />
    </Group>
  );
}
