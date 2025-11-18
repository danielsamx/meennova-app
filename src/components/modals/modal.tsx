import { Modal } from "@mantine/core";
import type { ReactNode } from "react";

interface Props {
  title: string;
  opened: boolean;
  onClose: () => void;
  children: ReactNode;
}

export default function OwnModal({
  title,
  opened,
  onClose,
  children,
  ...rest
}: Props) {
  return (
    <Modal
      opened={opened}
      onClose={onClose}
      centered
      size="md"
      title={title}
      {...rest}
    >
      {children}
    </Modal>
  );
}
