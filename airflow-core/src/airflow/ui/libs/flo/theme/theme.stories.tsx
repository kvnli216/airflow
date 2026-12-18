import type { ReactNode } from "react";

/*!
 * Licensed to the Apache Software Foundation (ASF) under one
 * or more contributor license agreements.  See the NOTICE file
 * distributed with this work for additional information
 * regarding copyright ownership.  The ASF licenses this file
 * to you under the Apache License, Version 2.0 (the
 * "License"); you may not use this file except in compliance
 * with the License.  You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */
import {
  Box,
  Button,
  Checkbox,
  createListCollection,
  Dialog,
  Flex,
  Portal,
  Select,
  Switch,
  Table,
  Text,
} from "@chakra-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";

import { colors } from "./colors";
import { semanticColors } from "./semanticColors";

const meta: Meta = {
  parameters: {
    docs: {
      description: {
        component:
          "Flo's theme: raw color scales (colors.ts), semantic color tokens (semanticColors.ts) and recipes (recipes.ts). Flip light/dark in the toolbar to see semantic tokens change. `recipes` is currently empty; the stories below cover each slot recipe.",
      },
    },
  },
  title: "Flo/Theme",
};

export default meta;

type Story = StoryObj;

type Swatch = { readonly bg: string; readonly label: string; readonly note?: string };

const SwatchGrid = ({ swatches }: { readonly swatches: ReadonlyArray<Swatch> }) => (
  <Flex gap={3} wrap="wrap">
    {swatches.map(({ bg, label, note }) => (
      <Box data-testid="swatch" key={label} width="140px">
        <Box bg={bg} borderColor="border" borderWidth="1px" height="48px" rounded="md" />
        <Text color="fg" fontSize="xs" fontWeight="semibold">
          {label}
        </Text>
        {note === undefined ? undefined : (
          <Text color="fg.muted" fontSize="xs">
            {note}
          </Text>
        )}
      </Box>
    ))}
  </Flex>
);

const Section = ({ children, title }: { readonly children: ReactNode; readonly title: string }) => (
  <Box mb={6}>
    <Text color="fg" fontWeight="bold" mb={2}>
      {title}
    </Text>
    {children}
  </Box>
);

const isFlatToken = (entry: object): entry is { value: string } => "value" in entry;

export const Colors: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "Raw color scales from colors.ts: `black` plus 50 to 950 shades per palette. Use a raw token like `brand.500` only for things that must not change with color mode. For anything that should follow light/dark, use a semantic token (`fg`, `bg`, `border`, or `<palette>.solid`) instead.",
      },
    },
  },
  render: () => (
    <>
      {Object.entries(colors).map(([palette, scale]) => {
        const swatches: Array<Swatch> = isFlatToken(scale)
          ? [{ bg: palette, label: palette, note: `colors.${palette}` }]
          : Object.keys(scale).map((shade) => ({
              bg: `${palette}.${shade}`,
              label: `${palette} ${shade}`,
              note: `colors.${palette}.${shade}`,
            }));

        return (
          <Section key={palette} title={palette}>
            <SwatchGrid swatches={swatches} />
          </Section>
        );
      })}
    </>
  ),
};

export const SemanticColors: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "Semantic tokens from semanticColors.ts. Each palette (brand, task states like `success` and `failed`, and the Tailwind colors) has the same seven tokens: `solid`, `contrast`, `fg`, `muted`, `subtle`, `emphasized`, `focusRing`. They resolve to a different shade in light and dark, so prefer them over raw colors. `contrast` is text that sits on `solid`. Palettes are generated from one function, so a task-state palette is just another palette's shades; don't assume it means more than its name.",
      },
    },
  },
  render: () => (
    <>
      {Object.entries(semanticColors).map(([palette, tokens]) => (
        <Section key={palette} title={palette}>
          <SwatchGrid
            swatches={Object.keys(tokens).map((name) => ({
              bg: `${palette}.${name}`,
              label: name,
              note: `${palette}.${name}`,
            }))}
          />
        </Section>
      ))}
    </>
  ),
};

const dialogSizes = ["xl", "cover", "full"] as const;

export const DialogRecipe: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "Slot recipe `dialog`: default size is `xl`, the body has padding 4, the header uses `brand.muted`, the footer is separated by a top border, and the content uses `bg` (not `bg.panel`). `cover` and `full` are meant to reach the viewport edges. Use `Dialog` for modals; don't restyle slots with props, change the recipe instead.",
      },
    },
  },
  render: () => (
    <Flex gap={3}>
      {dialogSizes.map((size) => (
        <Dialog.Root key={size} size={size}>
          <Dialog.Trigger asChild>
            <Button variant="outline">{`Open ${size}`}</Button>
          </Dialog.Trigger>
          <Portal>
            <Dialog.Backdrop />
            <Dialog.Positioner>
              <Dialog.Content>
                <Dialog.Header>
                  <Dialog.Title>{`Dialog ${size}`}</Dialog.Title>
                  <Dialog.CloseTrigger />
                </Dialog.Header>
                <Dialog.Body>Body</Dialog.Body>
                <Dialog.Footer>
                  <Dialog.ActionTrigger asChild>
                    <Button variant="outline">Cancel</Button>
                  </Dialog.ActionTrigger>
                </Dialog.Footer>
              </Dialog.Content>
            </Dialog.Positioner>
          </Portal>
        </Dialog.Root>
      ))}
    </Flex>
  ),
};

const sizes = ["sm", "md", "lg"] as const;

export const CheckboxRecipe: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "Slot recipe `checkbox`: default size is `sm` and the root uses the `brand` color palette. Use `Checkbox` for independent on/off choices; for a single setting that applies immediately, see Switch.",
      },
    },
  },
  render: () => (
    <Flex direction="column" gap={3}>
      <Checkbox.Root>
        <Checkbox.HiddenInput />
        <Checkbox.Control />
        <Checkbox.Label>default</Checkbox.Label>
      </Checkbox.Root>
      {sizes.map((size) => (
        <Checkbox.Root key={size} size={size}>
          <Checkbox.HiddenInput />
          <Checkbox.Control />
          <Checkbox.Label>{size}</Checkbox.Label>
        </Checkbox.Root>
      ))}
    </Flex>
  ),
};

const collection = createListCollection({ items: ["One", "Two", "Three"] });

export const SelectRecipe: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "Slot recipe `select`: the only change is the default size, `sm`. Use `Select` to pick from a short fixed list.",
      },
    },
  },
  render: () => (
    <Flex direction="column" gap={3} width="240px">
      {[undefined, ...sizes].map((size) => (
        <Select.Root collection={collection} key={size ?? "default"} size={size}>
          <Select.HiddenSelect />
          <Select.Control>
            <Select.Trigger>
              <Select.ValueText placeholder={size ?? "default"} />
            </Select.Trigger>
          </Select.Control>
        </Select.Root>
      ))}
    </Flex>
  ),
};

export const SwitchRecipe: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "Slot recipe `switch`: default size is `sm`, and the control gets an inset 1px outline (`gray.400` light, `gray.500` dark) so the off state stays visible. Use `Switch` for a setting that takes effect immediately; use Checkbox when the choice is submitted with a form.",
      },
    },
  },
  render: () => (
    <Flex direction="column" gap={3}>
      <Switch.Root>
        <Switch.HiddenInput />
        <Switch.Control />
        <Switch.Label>default</Switch.Label>
      </Switch.Root>
      {sizes.map((size) => (
        <Switch.Root key={size} size={size}>
          <Switch.HiddenInput />
          <Switch.Control />
          <Switch.Label>{size}</Switch.Label>
        </Switch.Root>
      ))}
    </Flex>
  ),
};

export const TableRecipe: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "Slot recipe `table`: the only change is the default size, `sm` (cell padding 2 instead of 3 for `md`). Use `Table` for simple static tables; this recipe says nothing about sorting or pagination.",
      },
    },
  },
  render: () => (
    <Flex direction="column" gap={4}>
      {[undefined, ...sizes].map((size) => (
        <Table.Root key={size ?? "default"} size={size}>
          <Table.Header>
            <Table.Row>
              <Table.ColumnHeader>{size ?? "default"}</Table.ColumnHeader>
              <Table.ColumnHeader>Value</Table.ColumnHeader>
            </Table.Row>
          </Table.Header>
          <Table.Body>
            <Table.Row>
              <Table.Cell>Row</Table.Cell>
              <Table.Cell>1</Table.Cell>
            </Table.Row>
          </Table.Body>
        </Table.Root>
      ))}
    </Flex>
  ),
};
