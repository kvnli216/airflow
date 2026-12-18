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
import type { ReactNode } from "react";

import { Box, Flex, Text } from "@chakra-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta: Meta = {
  parameters: {
    docs: {
      description: {
        component:
          "Flo's color tokens. Palette is the raw scales in colors.ts; Semantic tokens are semanticColors.ts, which resolve differently in light and dark. Flip the color mode in the toolbar to compare.",
      },
    },
  },
  title: "Foundations/Colors",
};

export default meta;

type Story = StoryObj;

import { colors } from "./colors";
import { semanticColors } from "./semanticColors";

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

export const Palette: Story = {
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

export const SemanticTokens: Story = {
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
