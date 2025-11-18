import { Flex, Stack, Text, TextInput } from "@mantine/core";
import { IconTag } from "@tabler/icons-react";

export function CreateCocktail() {
  return (
    <Stack gap={10}>
      <Flex align="center" gap={6} style={{ flex: 1 }}>
        <IconTag size={14} />
        <Text size="xs">Título</Text>
      </Flex>
      <TextInput placeholder="Título" />
    </Stack>
  );
}
